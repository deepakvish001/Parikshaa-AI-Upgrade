## Samasya

**Notes ko ek jagah rakho jo board ke sawaalon ka jawab de aur jise bahar se koi badal na sake.**

```text
Input                  Output
8                      n1 n3
save n1 asha water 2   n2 n3
save n2 ravi mess 5    n2 n3
save n3 asha mess 5    asha water 2
by asha                none
about mess
top 3
get n1
get n9
```

Finders ids ko aane ke kram mein dete hain. n2 aur n3 dono par 5 stars hain, isliye purana wala pehle hai.

## Samasya samjho

- `writtenBy` aur `aboutTopic` wahi sawaal hain jo warden poochega. Caller ko map ya loop kabhi nahi dikhta.
- Badlaav ka ek hi darwaza hai, `save`; jo badla hua note save nahi hua wo bas caller ka note hai.
- Badla hua note apni jagah rakhta hai, isliye edit se board ka kram nahi bigadta.

> **Note:** Isi ko repository pattern kehte hain: storage kuch methods ke peeche, jo domain ke shabdon mein hain.

## Hal tak pahuncho

### Example 1: ek note jo padha gaya, us par likha gaya aur phenk diya gaya

Zoya ke note z1 par 1 star hai. Program use leta hai aur 7 likhta hai, par save nahi karta. Phir poochho to repository 1 kehti hai. Ab program use le, 7 likhe aur save kare; uske baad jawab 7 hai.

**Kyun ye example?** Isse dono copies dikhti hain, ek andar aur ek bahar, aur wo pal jab wo milti hain.

### Brute force

Andar ki list hi de do aur har caller khud chhaante. Jaldi hi wahi loop das jagah hota hai, aur unme se koi bhi note badal sakta hai ya list khaali kar sakta hai.

### Optimal

id se note ka map rakho jo kram yaad rakhe. Note ko andar aate aur bahar jaate waqt copy karo. Ek private helper chhaantta aur copy karta hai, isliye har finder ek line ka hai jo sirf apni shart kehta hai, aur koi finder copy bhool nahi sakta.

```text
  The program  ---------->  NoteRepository
   |                        save, byId, remove
   |                        writtenBy, aboutTopic
   |                        starredAtLeast
   |                             |
   | its own copies              | owns, in order of adding
   v                             v  0..*
  Note                          Note
  id, author, topic, stars
```

## Code likho

Ek `NoteRepository` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a finder, O(n log n) for the sorted one hai aur extra space O(n) hai.

Aam galti: Sirf `save` mein copy karna aur andar ke notes bahar de dena. Sab sahi lagta hai jab tak caller mili hui cheez na badle, aur uske saath repository bhi badal jaati hai.

**Repository jo rakhti hai, use sirf `save` badal sakta hai.**

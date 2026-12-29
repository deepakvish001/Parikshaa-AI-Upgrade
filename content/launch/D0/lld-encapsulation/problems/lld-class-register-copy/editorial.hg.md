## Samasya

**Jo poochhe use naam do, par unhe badalne ki taakat mat do.**

```text
Input         Output
7             yes
add asha      yes
add ravi      no
add asha      asha ravi
names         2
roll ravi     yes
remove asha   ravi
names
```

Do naam jaate hain, dobara wala mana hota hai. Ravi doosra hai, isliye uska roll number 2 hai. asha ka naam katne par list mein wahi akela hai.

## Samasya samjho

- `names()` ek object lautata hai, aur jiske paas list hai wo use edit kar sakta hai.
- Vaade ke do pehlu hain: bahar ke edits andar na aayein, aur andar ke baad ke badlaav bahar na jaayein.
- Roll number jagah hai, aur jagah badalti hai.

> **Note:** Object se bahar jaane wali cheez ki copy dene ko defensive copy kehte hain.

## Hal tak pahuncho

### Example 1: cricket team ki sheet

Register mein dev aur om hain. Program naam maangta hai, apni list mein jay likhta hai aur dev kaat deta hai, to uske paas om aur jay hain. Register ab bhi dev aur om kehta hai. Ab dev hataya jaata hai: register om kehta hai, aur program ki list pehle jaisi om aur jay hai.

**Kyun ye example?** Isme ek hi list par vaade ke dono pehlu parkhe jaate hain.

### Brute force

Andar rakhi list hi lauta do. Field ko private likhne se kuch nahi hota, kyunki method wahi list haath mein de deta hai. Caller ka edit `add` se hokar nahi jaata, isliye ek naam do baar bhi aa sakta hai.

### Optimal

Ek list private rakho. Use sirf `add` aur `remove` chhoote hain. `names()` har baar nayi list banata hai: Python mein `list(...)`, Java mein `new ArrayList<>(...)`, JavaScript mein spread. C++ mein `vector` ko value se lautana hi copy hai. Copy mein utne step lagte hain jitne naam hain, jo bharose wale register ke saamne kam hai.

```text
   ClassRegister                       the program
   - list (hidden)                     its own list
     asha ravi joy  --- names() --->   asha ravi joy
          ^               copies            ^
          |                                 |
   add, remove                         write, cut
   only the register's                 only the program's
   own methods                         own edits
```

## Code likho

Ek `ClassRegister` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a call hai aur extra space O(n), and O(n) for each list given out hai.

Aam galti: Samay bachane ke liye ek taiyaar copy rakhna aur wahi baar baar dena. Tab doosre caller ko pehle ke edits milte hain. Unmodifiable view bhi yahan ek jaal hai: caller ke edits toot jaate hain, aur wo baad mein register ke saath badalta hai.

**Private field tabhi private hai jab tumhari lautayi koi cheez us tak wapas na pahunchaye.**

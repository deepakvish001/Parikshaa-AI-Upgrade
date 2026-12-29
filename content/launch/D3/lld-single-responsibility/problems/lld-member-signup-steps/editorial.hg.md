## Samasya

**Sign-up ko rules, book, steps aur audit mein baanto, aur har failure ko wahin rehne do jahan wo hui.**

```text
Input                    Output
6                        audit: join asha 1
rule gate name 3         mail asha 1
rule gate age 12 60      member 1
step gate mail           audit: refuse bo short young
join gate asha 20 year   refused short young
join gate bo 9 month     1
members
```

Asha paas hoti hai, isliye book number 1 deti hai, audit likhta hai aur mail jaata hai. `bo` ke liye dono rules ek ek shabd dete hain, aur book mein kuch nahi judta.

## Samasya samjho

- Rule sirf jaanchta hai. Use nahi pata kaun pooch raha hai ya aage kya hoga.
- Naam aur number ka ek hi sach book hai, saare desks ke liye.
- Steps aur audit bahar ke hisse hain. Wo kabhi bhi band ho sakte hain.
- `SignUp` ghatnaon ka kram aur apne desk ka late kaam rakhta hai.

> **Note:** Jo hona hi chahiye aur jo ho to achha, dono ka bachaav alag hai: account pehle banta hai, baaki uske baad.

## Hal tak pahuncho

### Example 1: library jo card aur mail bhejti hai

Card printer band hai. Neha judti hai aur use number 5 milta hai, `late card` likha jaata hai, aur mail phir bhi jaata hai. Jawab `member 5 late card` hai. Theek hone ke baad retry uska card number 5 ke saath chhaapta hai, aur list khaali ho jaati hai.

**Kyun ye example?** Isme beech ki failure, uske baad ka kaam, aur ye dikhta hai ki number aur form sambhaal kar rakhe gaye.

### Brute force

Lamba method rehne do aur uske aas paas ek guard laga do. Program ab crash nahi hota. Par failure ke baad ke steps gayab hain, jawab ek andaaza hai, aur retry karne ko kuch nahi. Har naya rule ab bhi wahi method kholta hai jo account banata hai.

### Optimal

Har rule ko ek sawaal wali class do, aur naam book ko do. Tab `join` statement ki list jaisa padha jaata hai. Ek chhota method step chalata hai aur batata hai ki chala ya nahi. Doosra audit ko likhta hai aur uski failure nigal leta hai. Late kaam step, number aur form ki list hai, aur `retry` purani list par chalte hue nayi banata hai.

```text
 «Rule» <----0..*---- SignUp ----0..*----> «Step»
 problem(form)   addRule, addStep         name, run
  ^    ^    ^      join, retry                ^
  |    |    |       |        |                |
 Name Age  Plan     | shared | shared     LoudStep
 Rule Rule Rule     v        v
              MemberBook  «Audit» <---- LoudAudit
         has, add, count  write(line)
   (PlanRule, LoudStep and LoudAudit are the program's)
```

## Code likho

Ek `SignUp` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + s) for a join, r rules and s steps hai aur extra space O(m + w), members and waiting steps hai.

Aam galti: Steps ke poore loop ke aas paas ek hi guard. Dekhne mein savdhaan lagta hai, par pehli failure loop khatam kar deti hai, isliye kharab mail gift ko bhi le doobta hai.

**Guard ek call ke aas paas lagao, poore din ke aas paas nahi.**

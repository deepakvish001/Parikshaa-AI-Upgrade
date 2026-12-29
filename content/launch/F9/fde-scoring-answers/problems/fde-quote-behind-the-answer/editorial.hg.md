## Samasya

**Har answer ko us line ke saath jaancho jo use saabit karni chahiye.**

```text
Input
1
{"pages": ["Site engineer. Led a team of 12 people.", "Referee: Anil Rao led a team of 40."], "questions": [{"id": 1, "key": {"answer": "Yes", "pages": [1]}, "reply": {"answer": "yes", "quote": "Led a team of 12 people.", "page": 1}}, {"id": 2, "key": {"answer": "Yes", "pages": [1]}, "reply": {"answer": "yes", "quote": "Anil Rao led a team", "page": 2}}, {"id": 3, "key": {"answer": "12", "pages": [1]}, "reply": {"answer": "40", "quote": "led a team of 40.", "page": 2}}]}

Output
{"answers_right": 2, "can_be_shown": 1, "verdicts": {"1": "good", "2": "wrong place", "3": "wrong answer"}}
```

Do answers sahi hain, par ek referee ki taraf ishaara karta hai, isliye sirf ek dikhaya ja sakta hai.

## Samasya samjho

- `answers_right` aur `can_be_shown` do numbers hain, aur unke beech ka fark Yusuf ka risk hai.
- `made up` source ki sabse buri galti hai: wo line kisi ne likhi hi nahi.
- `wrong page number` sabse halki hai: line sach hai, bas uska raasta galat hai.

> **Note:** Key ka page insaan deta hai. Baat do pages par ho to dono key mein hone chahiye, warna achhe replies ke number katte hain.

## Hal tak pahuncho

### Example 1: ek baat jo do baar likhi hai

Page 1 aur 3 dono par "site engineer since May 2019" hai, aur key mein page 3 hai. Reply is line ko page 1 ke saath quote karta hai. Wo page 3 par bhi hai, isliye jagah galat nahi, sirf page number galat hai.

**Kyun ye example?** Ye dikhata hai ki quote wale saare pages jaanna kyun zaroori hai, sirf pehla nahi.

### Brute force

Har page ko words mein kaato aur quote ko us par khiskaao. Ye exact hai, par har jagah words ki poori list milani padti hai.

### Optimal

Pages ek baar saaf karo. Quote ke liye un saare pages ke numbers jama karo jin par wo dono taraf space ke saath hai. Set khaali hai kya, `& key` ke baad khaali hai kya, bataya hua page us mein hai kya: yahi teen sawaal verdict dete hain.

## Code likho

Input padho, `check_quotes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(questions · page text) hai aur extra space O(page text) hai.

Aam galti: Bina spaces ke seedha `in` lagana. Tab "team of 12" se "team of 1" saabit ho jaata hai, aur galat daave ko hara nishaan mil jaata hai.

**Answer aur uske source ko alag alag score karo, aur wahi dikhao jo dono mein paas ho.**

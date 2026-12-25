## Samasya

**Saare sabse door offices ko cover karne wala sabse neeche ka office aur unki depth batao.**

```text
Input   Output
5       2 2
2 3
4 5
0 0
0 0
0 0
```

Office 4 aur 5 office 1 se do hand-over door hain aur koi office unse door nahi. Dono office 2 ke neeche hain, to jawab office 2 aur depth 2 hai.

## Samasya samjho

- `left[i]` aur `right[i]` `i` ke seedhe neeche wale offices hain; 0 matlab koi nahi.
- Depth hand-overs ginti hai, isliye office 1 ki depth 0 hai.
- Sabse door office ek hi ho to jawab wahi office hai.

> **Note:** Office ke number unki jagah ke baare me kuch nahi batate, to child ka number parent se chhota bhi ho sakta hai.

## Hal tak pahuncho

### Example 1: ek tane ke neeche barabar lambi do daaliyan

Head office 1 lo jiske neeche sirf right office 2 hai, aur office 2 ke neeche 3 aur 4. Office 3 aur 4 ki height 1 hai. Office 2 ko dono taraf barabar dikhti hain, to wo khud ko chunta hai aur height 2 hoti hai. Office 1 ko left me 0 aur right me 2 dikhta hai, to wo office 2 leta hai.

**Kyun ye example?** Head office sab kuch cover karta hai, par sabse neeche wala nahi hai. Walk dikhata hai ki choice bina badle upar jaata hai.

### Brute force

Har office ke neeche ki list banao aur dekho saare door offices usme hain ya nahi. Ye sahi hai, par 60000 offices ki chain par ek arab se zyada steps lagte hain.

### Optimal

Ek office dekho. Left taraf lambi ho to uske neeche ke saare sabse door offices left me hain, to uska jawab left wale ka jawab hai. Right ke liye bhi yahi. Dono height barabar hon to door offices dono taraf hain, isliye sirf yahi office unhe cover karta hai. Upar se bani list ko ulta chalo taaki children pehle ho jaayen, aur height aur choice saath rakho. Har office ek baar, to O(n), aur gehri recursion bhi nahi.

## Code likho

Input padho, `lowestOffice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-lowest-office-over-far-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: neeche utarte hue har office par height dobara nikaalna. Code chhota lagta hai, par chain par ye quadratic ho jaata hai.

**Har subtree se do baatein ek saath lautao, to use do baar kabhi nahi chalna padta.**

## Samasya

**Khandaan ko aise list karo ki har person ki chhoti side pehle aaye.**

```text
Input   Output
5       1 3 2 4 5
2 3
4 5
0 0
0 0
0 0
```

Akela person 3 group 2, 4, 5 se chhota hai, to 3 seedha 1 ke baad. Phir 2 apni do barabar sides ke saath.

## Samasya samjho

- Line person se shuru hoti hai aur ek side poori karke doosri leti hai.
- Sides logon ki ginti se compare hoti hain, height se nahi.
- Khaali side me zero log hain.

> **Note:** Do sides ka order har person par alag ho sakta hai.

## Hal tak pahuncho

### Example 1: ooncha par bada nahi

Person 1 ka left 2 aur right 3 lo. 2 ke neeche sirf 4 hai, aur 3 ke children 5 aur 6 hain. Left side me do log aur right me teen, to line 1, 2, 4, 3, 5, 6 hai.

**Kyun ye example?** Dono sides do floor oonchi hain, isliye farak sirf logon ki ginti se pata chalta hai.

### Brute force

Har child ki line recursion se banao aur chhoti pehle jodo. Har level par lists dobara copy hoti hain, jo lambi line par lagbhag n squared kharcha hai.

### Optimal

Sizes neeche se aate hain. Logon ko upar se list karo, phir us list par ulta chalkar children ke sizes jodo. Uske baad ek stack se line banti hai: badi side pehle push karo, taaki chhoti upar rahe.

## Code likho

Input padho, `sweetQueue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reunion-sweets-smaller-family-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: barabari me right side ko pehle jaane dena. Niyam kehta hai ki barabar size par left side pehle.

**Jo chahiye use neeche se nikaalo, phir order upar se likho.**

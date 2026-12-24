## Samasya

**Sabse zyada bina bacche wale logon ki row batao, tie par sabse door wali row lo.**

```text
Input           Output
8               2 2
1 1 1 2 2 3 5
```

Person 1, 2, 3 aur 5 parents hain. Baaki hain row 1 me 4, row 2 me 6 aur 7, aur row 3 me 8.

## Samasya samjho

- Parent list har insaan ki chart me jagah batati hai.
- Jiska number parent list me kabhi nahi aata, uske bacche nahi hain.
- Ek insaan wale chart ka jawab `0 1` hai.

> **Note:** Sirf bina bacche wale gine jaate hain, isliye parents se bhari row ek chhoti row se haar sakti hai.

## Hal tak pahuncho

### Example 1: tie wala chhota chart

6 log lo jinke parents 1, 1, 2, 3, 3 hain. Person 4 row 2 me hai, aur person 5 aur 6 bhi row 2 me hain. Baaki sab parents hain, to row 2 3 logon ke saath jeetti hai.

**Kyun ye example?** Row 0 aur 1 ke parents gine hi nahi jaate, jabki row 1 me do log hain.

### Brute force

Har insaan ke liye parent list me uska number dhundo aur row ke liye person 1 tak chadho. 100000 logon par ye lagbhag 10 billion steps hain.

### Optimal

Parents ke number chhote hain, to `row[i] = row[parent] + 1` 2 se n tak bhar sakte hain. Usi pass me parent mark karo. Phir har bina mark insaan ki row ke counter me 1 jodo. Counters scan karo aur barabar value par bhi best badlo, taaki door wali row rahe.

## Code likho

Input padho, `busiestRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:family-row-with-most-childless-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: aakhri scan me strict greater sign lagana, jo tie par paas wali row rakh leta hai.

**Depth ka ek array aur has-child ka ek array leaves ke kai sawaal suljha dete hain.**

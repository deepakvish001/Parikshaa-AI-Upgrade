## Samasya

**Har sadak ke liye gino ki sirf use band karne par kitni doosri sadkein lifeline banti hain.**

```text
Input   Output
7 8     3 3 3 3 0 2 2 2
1 2
2 3
3 4
4 1
4 5
5 6
6 7
7 5
```

Square ek hi round hai, to uski chaaron sadkein ek doosre par tiki hain. Triangle doosra round hai. Dono ke beech ki sadak pehle se lifeline hai.

## Samasya samjho

- Nayi lifeline `j` pehle kisi round par thi, aur aisa har round sadak `i` se guzarta tha.
- Jo sadak pehle se lifeline hai wo kisi round par nahi, to use band karne se kuch nahi badalta: jawab 0.
- Parallel sadkein alag sadkein hain.

> **Note:** Do sadkein partner hain jab dono band karne par map kat-ta hai par akeli ek se nahi. Ye rishta sadkon ko groups me baant deta hai.

## Hal tak pahuncho

### Example 1: do villages ke beech teen raaste

Village 1 aur 2 ko 1-3-2, 1-4-2 aur ek seedhi sadak se jodo. Sadak 1-3 band karo: sirf 3-2 lifeline banti hai. Seedhi sadak band karo: kuch nahi banta, kyunki baaki do raaste ab bhi round banate hain.

**Kyun ye example?** Paanchon sadkein ek hi jude block me hain, phir bhi jawab alag hain. To block ka size jawab nahi hai.

### Brute force

Sadak i band karo, phir har doosri sadak ko search se test karo. Ye lagbhag m ka square searches hain, 60000 sadkon ke liye bahut slow.

### Optimal

Search tree banao. Har extra sadak tree ke saath ek round banati hai. `i` aur `j` partner tabhi hain jab dono ko extra sadkon ka ek hi set cover karta ho, jahan extra sadak khud ko cover karti hai. Sets milaana slow hai, isliye har extra sadak ko random 60-bit number do. Tree sadak ko cover karne wale numbers ka XOR milta hai: number ko extra sadak ke dono siron par daalo aur tree me upar XOR karo. Barabar number matlab barabar set, bahut chhoti si chance chhod kar. Value 0 matlab sadak ko koi cover nahi karta. Jawab usi number ki ginti minus 1 hai.

## Code likho

Input padho, `newLifelines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:new-lifelines-after-road-under-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: random numbers ki jagah sadak ke number lena, kyunki 1 XOR 2 XOR 3 hota hai 0.

**Cover karne wali sadkon ka set ek random XOR se milaya ja sakta hai.**

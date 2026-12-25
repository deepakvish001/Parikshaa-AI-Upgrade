## Samasya

**Jodiyon ki bina chakkar directions gino jisme sirf s ko kuch na mile aur sirf t kuch na bheje.**

```text
Input     Output
4 6 1 4   2
1 2
1 3
1 4
2 3
2 4
3 4
```

1 ki saari jodiyan 1 se bahar jaati hain, aur 4 ki saari jodiyan 4 ke andar. Jodi 2 aur 3 kisi bhi taraf ho sakti hai, aur kisi me chakkar nahi banta.

## Samasya samjho

- Har jodi ko do me se theek ek direction milti hai.
- Account s akela hai jise kuch nahi milta, aur account t akela hai jo kuch nahi bhejta.
- Do hisson wale graph ka koi tareeka nahi, kyunki har hisse ko apni shuruaat chahiye.

> **Note:** n zyada se zyada 15 hai, par m 105 ho sakta hai, to saari directions try karna namumkin hai.

## Hal tak pahuncho

### Example 1: chaar ka ring

Ring 1-2-3-4 lo, s = 1 aur t = 2. Jodi 1-2 1 se 2 jaati hai. Baaki teen jodiyan 4 aur 3 se hokar 1 se 2 tak ka raasta hain, jo 1 se 2 hi chalega. To 1 tareeka hai.

**Kyun ye example?** Isse dikhta hai ki paisa sirf ek hi account par rukna chahiye.

### Brute force

Saari 2^m directions try karo aur teeno baatein check karo. 105 jodiyon par ye namumkin hai.

### Optimal

`ways(S)` S ke andar wo bina chakkar directions hain jisme sirf s source hai. Aisi direction me sinks hote hain, aur wo aapas me jude nahi hote. s ke alawa accounts ka ek non-empty independent set I chuno jisme har ek ka S me I ke bahar partner ho. Inhe sinks banakar baaki ki kisi bhi direction me jodo, aur I ke size ke hisaab se sign badlo: `ways(S) = sum of (-1)^(|I|+1) · ways(S without I)`. Jawab ke liye t aur ek extra independent set K ko sink banao aur baaki ka `ways` lo. `(-1)^|K|` sign ke saath jodne se doosre sinks wale saare cases hat jaate hain.

## Code likho

Input padho, `countWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:money-flows-with-one-source-run]]

Time complexity O(3^n) hai aur extra space O(2^n) hai.

Aam galti: ye bhool jaana ki hataye gaye account ka baaki me partner hona chahiye, warna use kuch nahi milega.

**Theek yahi sinks chahiye to kam se kam ye fix karo aur extras ghatao.**

## Samasya

**Aujaar baantne ke wo tareeke gino jinme har ghere me kam se kam L maali hon.**

```text
Input   Output
4 2     9
```

4 maali aur L = 2 par ya to charon ek ghera banate hain, 3! = 6 tareeke, ya do jodiyan, 3 tareeke. Total 9.

## Samasya samjho

- Aujaar baantna n ki ek permutation hai.
- Ghera us permutation ka cycle hai.
- L = 1 par sab allowed hai, to jawab n! hai.

> **Note:** L = 2 wahi classic case hai jisme kisi ko apna aujaar nahi milta.

## Hal tak pahuncho

### Example 1: paanch maali, teen ya zyada ke ghere

n = 5 aur L = 3 lo. Do gheron ko kam se kam 6 maali chahiye, to ek hi ghera hai. 5 maaliyon ka ek ghera 4! = 24 tareekon se banta hai.

**Kyun ye example?** Bada L bahut kam shapes chhodta hai.

### Brute force

Saare n! tareeke try karke gheron ka peecha karo. n = 10 ke aas paas ye ruk jaata hai.

### Optimal

f(m) = m maaliyon ke sahi tareeke. Maali 1 ko pakdo aur uske ghere me s ≥ L log maano: use banane ke (m - 1)! / (m - s)! tareeke, aur baaki ke f(m - s). m! se divide karke g(m) = f(m) / m! likho. Saare factorials kat kar g(m) = (g(0) + ... + g(m - L)) / m bachta hai. Sum saath saath rakho, aur 1 se n ke inverses ek pass me nikaalo.

## Code likho

Input padho, `countSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gardener-tool-rings-not-small-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: derangement wali recurrence rakh kar sirf index badalna. L lambe gheron ko naya tark chahiye.

**Ek aadmi pakdo, uska cycle chuno, aur m! se divide karke prefix sum pao.**

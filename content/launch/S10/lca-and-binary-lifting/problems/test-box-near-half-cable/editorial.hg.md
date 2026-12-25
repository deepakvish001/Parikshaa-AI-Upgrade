## Samasya

**Har report ke liye u se v ke route ka wo pole batao jiski dono cable doori sabse kareeb hon.**

```text
Input   Output
4 3     3
1 2 3   2
2 3 4   3
4 1
2 2
1 4
```

Pehli report ka route 9 metre hai. Pole 4 se chalte hue doori 0, 4, 7 aur 9 hai. Doori ka double 9 ke sabse paas pole 3 par hai.

## Samasya samjho

- `parent` aur `length` har pole ke upar wale ek cable ko batate hain.
- Doori cable ke metre me gini jaati hai, cables ki ginti me nahi.
- Tie `u` ke paas wale pole ko milti hai, isliye `u v` aur `v u` ke jawab alag ho sakte hain.

> **Note:** Route ka total dist[u] + dist[v] - 2 · dist[top] hai, jahan top lowest common ancestor hai.

## Hal tak pahuncho

### Example 1: lambe cable ke andar aadha point

Line 1, 2, 3 lo, cables 10 aur 4 metre, aur report 3 1. Route 14 metre hai. Pole 3 se doori 0, 4, 14 hai. Aadha 7 hai. Pole 2 usse 3 metre peeche hai aur pole 1 usse 7 aage, to pole 2 jeetta hai.

**Kyun ye example?** Aadha point koi pole nahi hai. Uske dono taraf wale pole dekhne padte hain.

### Brute force

Route ke saare poles list karo, cables jodo aur best pole rakho. Ek report me 40000 poles ho sakte hain, aur 30000 reports par ek billion se zyada steps banenge.

### Optimal

Route par doori sirf badhti hai, isliye aadhe ke aas paas wale do poles hi matter karte hain. Agar u se top tak ki chadhai route ke aadhe se kam nahi, to aadha usi par hai, warna v wali chadhai par. Us end se 2^k steps me jump karo jab tak chali doori ka double total se zyada na ho. Pahunche pole ko parent se compare karo. Tie par u wali side neeche wala pole rakhti hai aur v wali side parent leti hai.

## Code likho

Input padho, `testPoles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:test-box-near-half-cable-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: aadhe se pehle wale aakhri pole par ruk jaana aur agla pole na dekhna.

**Tree ka path do chadhaiyan hain, aur badhti doori par jump kar sakte ho.**

## Samasya

**Saare bulbs off karne wale kam se kam presses nikaalo, jahan ek press do paas wale bulbs flip karta hai.**

```text
Input    Output
6        3
010010
```

Bulbs 2 aur 5 on hain. Teen presses bulb 2 ki light ko bulb 5 tak le jaate hain, jahan dono cancel ho jaate hain.

## Samasya samjho

- Ek press hamesha bulbs `i` aur `i+1` par lagta hai.
- Ek hi pair ko do baar press karne se kuch nahi badalta, to har pair 0 ya 1 baar press hota hai.
- Presses ke kram se farak nahi padta.

> **Note:** On bulbs ki ginti odd ho to zero kabhi nahi milta.

## Hal tak pahuncho

### Example 1: chaar on bulbs

`1100101` lo. 1s ki ginti 4 hai, yaani even. Har bulb ke baad prefix ginti 1, 2, 2, 2, 3, 3, 4 hai. Odd ginti bulbs 1, 5 aur 6 ke baad hai. To 3 presses chahiye: ek bulbs 1 aur 2 par, aur do jo light ko bulb 5 se bulb 7 tak le jaate hain.

**Kyun ye example?** Isme do alag pairs hain, to dikhta hai ki beech ka andhera hissa muft hai.

### Brute force

Har on-off pattern par search karo. Patterns 2 ki power n hote hain, to ye sirf lagbhag 20 bulbs tak chalta hai.

### Optimal

On ginti ki parity kabhi nahi badalti. Phir bulb `i` ke baad wali border dekho. Sirf is border wala press uske left ke on bulbs ki ginti ko ek se badalta hai. Wo ginti aakhir me 0 honi chahiye. Isliye border tabhi press hoti hai jab pehle `i` bulbs me 1s odd hon. Aisi borders ek pass me gino.

## Code likho

Input padho, `minPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-corridor-bulbs-neighbour-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf on bulbs ka aadha gin lena. Door-door ke do on bulbs ko kai presses lagte hain, beech ke har step ka ek.

**Pehle wo cheez dhoondho jo move badal nahi sakta, phir dekho har jagah kya karne par majboor hai.**

## Samasya

**Wo tags gino jinka ulta roop k · x + c se t ya kam jagahon par alag hai.**

```text
Input       Output
2 4 2 1 1   4
```

Base 2 me y = 2x + 1 digits ko ek jagah khiskakar 1 jod deta hai. 0000 se 0111 tak ke tags me chaar tags apne ulte roop se sirf ek jagah alag hain.

## Samasya samjho

- `y` ko `L` digits me aana chahiye, isliye sabse upar ki jagah se koi carry bahar nahi ja sakta.
- `y` ki jagah i ulte tag ki jagah i se milti hai, jo `x` ke doosre sire ka digit hai.
- `L` 10^18 tak jaata hai.

> **Note:** c < k hai, isliye har carry k se chhota hai.

## Hal tak pahuncho

### Example 1: base 10 aur tag 2178

k = 4, c = 0 lo. Neeche ke sire par 4 · 8 = 32, to 2 likha aur carry 3. Pehla digit 2 hai, to ye milta hai. Upar ke sire par 4 · 2 aur andar ka carry milkar 8 likhna chahiye, bina carry bahar bheje, to andar ka carry 0 maana. Phir 4 · 7 + 3 = 31, to 1 likha aur carry 3. Doosri taraf 4 · 1 + 3 = 7, bina carry ke: andaaza 3 hai. Dono 3 par milte hain, to 2178 sahi hai.

**Kyun ye example?** Upar ke sire ka andaaza baad me, beech me jaakar check hota hai.

### Brute force

Saare B^L tags try karna karib 20 digits par hi khatam ho jaata hai.

### Optimal

Jagahon ko bahar se andar jodiyon me padho. State hai (neeche wale hisse me aane wala carry, upar wale hisse ko jo carry bahar bhejna hai, ab tak ke farq). Har jodi ke liye do digits aur upar wale digit ka andar ka carry chuno; usse vaada kiya hua carry banna chahiye. L/2 jodiyon ke baad neeche ka carry vaade ke barabar hona chahiye; odd L me beech me ek digit aur aata hai. Carry ki zyada se zyada 36 jodiyan aur 4 ginti hain, aur har jodi ke moves same hain, to matrix powers kaam khatam karti hain.

## Code likho

Input padho, `riskyTags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-tag-read-from-wrong-end-run]]

Time complexity O(k^6 · t^2 · log L + k^2 · B^2) hai aur extra space O(k^4 · t + k · B) hai.

Aam galti: beech ka digit bhool jaana, jo khud alag jagah ho sakta hai aur jise carry aage bhi dena hota hai.

**Jab carry us taraf se aaye jo tumne padhi nahi, to andaaza lagao aur use wahan check karo jahan halves milte hain.**

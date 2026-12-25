## Samasya

**Wo kamre batao jo kamre 1 se kamre `n` tak ki har shortest walk par hain.**

```text
Input   Output
5 5     3
1 2     1 4 5
1 3
2 4
3 4
4 5
```

Dono shortest walks 3 darwaze leti hain. Wo sirf doori 1 par alag hain, ek kamra 2 leti hai aur doosri kamra 3, isliye dono me se koi zaroori nahi.

## Samasya samjho

- Sirf sabse kam darwazon wali walks maayne rakhti hain.
- Jo kamra ek shortest walk par ho par doosri par nahi, wo print nahi hota.
- Kram kamre 1 se doori ka hai.

> **Note:** Kamre 1 ke paas wali band gali ki bhi ek doori hai, par koi shortest walk usme nahi jaati.

## Hal tak pahuncho

### Example 1: ek raasta jo bat kar phir judta hai

Darwaze 1-2, 2-3, 2-4, 3-5, 4-5 aur 2-6 lo, exit 5 hai. Kamra 6 band gali hai. Kamre 1 se dooriyan 0, 1, 2, 2 aur 3 hain. Kamre 3 aur 4 ki doori 2 ek hi hai, to zaroori kamre 1, 2 aur 5 hain.

**Kyun ye example?** Isme bantwara bhi hai aur band gali bhi, yahi do cheezein jaldbaazi wale ideas ko dhokha deti hain.

### Brute force

Ek ek kamra band karke dobara search karo. 50000 kamron me 50000 searches, yaani billions of steps.

### Optimal

Kamre 1 se aur kamre `n` se search karo. Kamra kisi shortest walk par theek tab hai jab uski dono dooriyon ka jod total ho. Har shortest walk 0 se total tak har doori par aisa ek kamra leti hai. To jis doori par aisa ek hi kamra hai wo zaroori hai, aur do ya zyada hon to walk har ek se bach sakti hai.

## Code likho

Input padho, `mustPass` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:museum-rooms-no-short-walk-ski-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: kisi doori ke saare kamre ginna. Tab band gali ek zaroori kamre ko chhupa deti hai.

**Do searches, dono siron se, batati hain ki kaunse vertices shortest path par ho sakte hain.**

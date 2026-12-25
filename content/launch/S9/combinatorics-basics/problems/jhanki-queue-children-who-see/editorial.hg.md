## Samasya

**Line ke har kram me dekh paane wale bachchon ki ginti jodo.**

```text
Input     Output
4 1       38
2 1 3 3
```

`k = 1` me bachche ko tabhi dikhta hai jab aage koi barabar ya lamba bachcha na ho. 24 kramon me hisse 12, 12, 8 aur 6 hain, jinka jod 38 hai.

## Samasya samjho

- `k` wo ginti hai jitne barabar ya lambe bachche aage hon to dikhna band.
- Barabar height wale ek doosre ko rokte hain.
- Jawab bachche aur kram ke jode ginta hai, to wo `n!` se kaafi bada ho sakta hai.

> **Note:** Kram bachchon ka hai, heights ka nahi.

## Hal tak pahuncho

### Example 1: 1, 2, 2 height wale teen bachche

`k = 1` lo. Height 2 wale ko doosre 2 wale se aage hona hai: 6 me se aadhe kram, yaani 3 har ek. Height 1 wale ko teeno me sabse aage hona hai: 2 kram. Jod 8.

**Kyun ye example?** Isme barabari bhi hai aur chhota bachcha bhi, wahi do jagah jahan galti hoti hai.

### Brute force

Saare `n!` kram aazmao. 15 bachchon me hi ye ek trillion se zyada hai.

### Optimal

Har bachche ke liye pucho ki wo kitne kramon me dekhta hai. Chhote bachche kahin bhi khade hon, kuch nahi badalta. Sirf un `g` bachchon ka kram matter karta hai jo kam se kam utne lambe hain, aur bachcha unki `g` jagahon me har ek par barabar baar aata hai. Acchi jagahein pehli `min(k, g)` hain. To wo `n!·min(k, g)/g` kramon me dekhta hai. Heights ko lambe se chhote sort karo aur pointer se har `g` nikaalo. `1/g` ke liye modular inverse lo.

## Code likho

Input padho, `totalViewers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jhanki-queue-children-who-see-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `min(k, g)` bhool jaana, ya barabar height ko rokne wala na maanna.

**Jab ek cheez ke liye sirf kuch cheezein matter karti hain, to unka aapas ka kram hi dekho.**

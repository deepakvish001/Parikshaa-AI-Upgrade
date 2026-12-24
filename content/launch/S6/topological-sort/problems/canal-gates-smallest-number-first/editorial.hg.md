## Samasya

**Wo order print karo jisme keeper gates kholta hai jab wo hamesha sabse chhota allowed gate chunta hai.**

```text
Input   Output
4 3     3 1 4 2
3 1
4 2
1 2
```

Gate 3 aur 4 se pehle koi gate nahi, to 3 pehle khulta hai. Phir gate 1 free hai aur 4 se chhota hai. Gate 2 ko 4 aur 1 dono chahiye, isliye wo aakhir me hai.

## Samasya samjho

- Rule `u v` ek arrow hai, `u` se `v` ki taraf.
- Gate tab ready hai jab uske andar aane wale har arrow ka gate khul chuka ho.
- Rules me circle nahi hai, isliye jawab me hamesha saare `n` gates hote hain.

> **Note:** "Sabse chhota pehle" har step par lagta hai, us step ke ready gates me, sirf shuru me ek baar nahi.

## Hal tak pahuncho

### Example 1: ek gate jo der se ready hota hai

4 gates lo, rules `4 1` aur `3 2`. Shuru me 3 aur 4 ready hain. 3 kholo, gate 2 ready ho gaya. Ab 2 kholo, jo 4 se chhota hai. Phir 4 kholo, jisse gate 1 free hota hai. Order 3 2 4 1 hai.

**Kyun ye example?** Gate 1 ka number sabse chhota hai par wo aakhir me aata hai. Yaani numbers sort karna kaafi nahi, aur naya free hua gate purane se aage nikal sakta hai.

### Brute force

Har step par har gate aur har rule dekh kar sabse chhota free gate dhoondo. 100000 gates par ye arabon checks hain.

### Optimal

`waiting[g]` rakho, yaani `g` se pehle wale kitne gates band hain. `waiting = 0` wale saare gates min-heap me daalo. Sabse chhota nikaalo, likho, aur uske baad wale har gate ka `waiting` ghatao. Count 0 hote hi gate push karo. Har gate aur rule ek hi baar dekha jaata hai.

## Code likho

Input padho, `openOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canal-gates-smallest-number-fi-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: normal queue lagana. Wo gates ko ready hone ke order me kholti hai, number ke hisaab se nahi.

**Indegree ki ginti aur min-heap milkar sabse chhota sahi order dete hain.**

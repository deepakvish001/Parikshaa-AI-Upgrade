## Samasya

**Wo steps gino jinke baad jale hue lamps theek pehle kuch lamps hain.**

```text
Input       Output
5           3
1 3 2 5 4
```

Steps 1 se 5 ke baad sabse bada lamp number 1, 3, 3, 5, 5 hai. Steps 1, 3 aur 5 par wo step number ke barabar hai.

## Samasya samjho

- Step `k` ke baad theek `k` alag lamps jale hain.
- Neat moment ka matlab hai ki wo lamps `1` se `k` hain.
- Aakhri step hamesha neat hota hai.

> **Note:** Kaunse lamps jale hain, ye yaad rakhne ki zaroorat nahi. Ek number kaafi hai.

## Hal tak pahuncho

### Example 1: ek door ka lamp jo kaam rokta hai

Order 2, 1, 3, 5, 4 lo. Step 1 ke baad sabse bada 2 hai, 1 nahi. Step 2 ke baad 2 hai: neat. Step 3 ke baad 3 hai: neat. Step 4 ke baad 5 hai, 4 nahi. Step 5 ke baad 5 hai: neat. Ginti 3 hai.

**Kyun ye example?** Door ka lamp 5 step 4 ko rokta hai jab tak lamp 4 gap nahi bharta, aur sabse pehla step neat nahi hai.

### Brute force

Har step ke baad lamps 1, 2, aise k tak dekho ki sab jale hain. Jab lamps order me jalte hain to 100000 lamps par ye karib 5 billion checks hain.

### Optimal

`k` alag numbers jale hain. Agar unme sabse bada `k` hai, to sab 1 aur k ke beech hain, aur wahan k hi numbers hain, isliye wo theek 1 se k hain. Agar sabse bada k se upar hai, to wo lamp pehle kuch me nahi aata. Isliye running maximum rakho aur wo steps gino jahan wo step number ke barabar ho.

## Code likho

Input padho, `countMoments` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-field-lamps-first-few-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: jab lamps koi bhi lagatar block banayein tab moment ginna. Lamps 3, 4, 5 ek block hain par lamp 1 se shuru nahi hote.

**Permutation me pehli k values theek 1 se k tab hoti hain jab unka maximum k ho.**

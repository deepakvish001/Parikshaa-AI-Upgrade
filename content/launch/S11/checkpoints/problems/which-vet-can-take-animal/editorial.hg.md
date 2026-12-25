## Samasya

**Har jaanwar aur uske dono vets ke liye batao ki koi sabse bada assignment wo joda use karta hai ya nahi.**

```text
Input   Output
4 4     11
1 2     11
2 3     11
3 1     01
3 4
```

Vets 1 se 4 ke paas 4 jaanwar hain, to sab busy hain. Vet 4 ke paas sirf aakhri jaanwar hai, to vet 3 use kabhi nahi le sakta.

## Samasya samjho

- Jaanwar `i` ke liye sirf `u_i` aur `v_i` vets hain.
- Character `1` hai agar kam se kam ek best plan wo joda use karta hai.
- Har jaanwar ke paas kam se kam ek `1` hota hai.

> **Note:** Vets points hain aur jaanwar edges, aur do edges wahi do points jod sakti hain.

## Hal tak pahuncho

### Example 1: ek chain jo double edge me jaati hai

Vets 1, 2, 3 aur jaanwar 1-2, 2-3, 2-3 lo. 3 vets aur 3 jaanwar hain, to saare vets kaam karte hain. Vet 1 ke paas sirf pehla jaanwar hai. To jaanwar 1 vet 1 ko jaata hai, aur vet 2 use nahi le sakta. Baaki do jaanwar vets 2 aur 3 me adla-badli kar sakte hain.

**Kyun ye example?** Pehli edge ki ek side akela vet hai, jo sabse chhota tree hai, jabki double edge bridge nahi hai.

### Brute force

Saare 3^m plans try karo aur sabse bade rakho. Ye sirf das jaanwaron tak chalta hai.

### Optimal

V vets aur E jaanwar wale connected group me best plan min(V, E) operations karta hai. Agar E < V, to group ek tree hai jisme ek vet khali rehta hai, aur wo koi bhi ho sakta hai, to har choice chalti hai. Agar E ≥ V to har vet busy hai. Edge e vet x ko de sakte hain, jab tak e hatane par doosri side x se kat kar tree na ban jaaye: tab usme ek edge kam hai. To sirf bridges matter karte hain. Ek depth-first search low values aur har subtree ke vets aur edges deti hai, aur bridge ki dono sides ghata kar mil jaati hain.

## Code likho

Input padho, `vetChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:which-vet-can-take-animal-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: search me parent edge ki jagah parent vet use karna, jisse double edges bridge ban jaati hain.

**Do choices ko edge banao, phir har side ke vets aur jaanwar gino.**

## Samasya

**Zyada se zyada parcels do, aur phir zyada se zyada stamina bachao.**

```text
Input    Output
3 10 6   2 7
5 2
4 9
8 1
```

Gaon 2 bada khana deta hai, aur uska kuch hissa 10 ki limit par bekaar jaata hai. Uske baad gaon 1 karne par 7 bachta hai aur gaon 3 karne par 3. Koi order teeno nahi kar paata.

## Samasya samjho

- `need[i]` nikalne ke liye zaroori stamina bhi hai aur kharch hone wala bhi.
- `food[i]` trip ke baad judta hai, aur total `cap` par kaat diya jaata hai.
- Beech me rukna allowed hai, to jawab `0` parcels bhi ho sakta hai.

> **Note:** Gaon zyada se zyada 18 hain. Itne chhote number par har set ke liye kuch yaad rakha ja sakta hai.

## Hal tak pahuncho

### Example 1: ek khana jise intezaar karna chahiye

Maano `cap` 10 hai aur `start` bhi 10. Gaon A ko 8 chahiye aur wo kuch nahi deta. Gaon B ko 1 chahiye aur wo 9 deta hai. B pehle ho to khana 10 par kat jaata hai, phir A ke baad 2 bachta hai. A pehle ho to stamina 2 hota hai, phir B ke baad 10.

**Kyun ye example?** Dono order ek hi set karte hain, phir bhi ek me 2 bachta hai aur doosre me 10. Limit ki wajah se order matter karta hai.

### Brute force

Gaon ka har order try karo. 18 gaon par karib 6 · 10^15 orders hain, bahut zyada.

### Optimal

Served gaon ka ek set dekho. Alag orders alag stamina chhodte hain. Zyada stamina wala porter wo sab kar sakta hai jo kam wala kar sakta hai, aur kabhi neeche khatam nahi karta. Isliye har set ka sirf sabse bada stamina kaam ka hai. `best[mask]` wahi value hai. Shuru me `best[0] = start`. Har mile hue set se har bacha gaon try karo jiska `need[i] ≤ best[mask]` ho, aur bade set ko `min(cap, best[mask] - need[i] + food[i])` se update karo. Jawab sabse zyada gaon wala set hai, aur unme sabse badi value.

## Code likho

Input padho, `bestRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porter-stamina-tops-out-delive-run]]

Time complexity O(n · 2^n) hai aur extra space O(2^n) hai.

Aam galti: jo gaon lene se zyada lautate hain unhe sabse pehle karna. Limit wo extra khana phenk deti hai.

**Jab zyada kabhi bura nahi, to har set ka sirf maximum rakho.**

## Samasya

**Index ko aaj ke manuals tak laao, sirf badle hue texts ke paise do, aur padhne ki galti ko kabhi delete mat samjho.**

```text
Input
1
{"batch": 2, "index": [{"id": "TR-20#1", "manual": "TR-20", "page": 1, "text": "Switch off."}, {"id": "TR-20#2", "manual": "TR-20", "page": 1, "text": "Dry the seat."}, {"id": "KH-8#1", "manual": "KH-8", "page": 1, "text": "Use oil."}], "tonight": {"TR-20": [{"id": "TR-20#1", "page": 1, "text": "Switch off."}, {"id": "TR-20#3", "page": 2, "text": "Start it."}]}}

Output
{"calls": 1, "deleted": ["KH-8#1", "TR-20#2"], "index": {"TR-20#1": ["TR-20", 1, "11:h off."], "TR-20#3": ["TR-20", 2, "9:rt it."]}, "put": ["TR-20#3"], "set_page": [], "texts": 1}
```

Ek part waisa hi hai, ek naya hai, ek apne manual se chala gaya, aur ek manual poora chala gaya. Isliye ek text ke paise lagte hain aur do parts delete hote hain.

## Samasya samjho

- `None` ka matlab hai "mujhe nahi pata". List, chahe khaali ho, matlab "maine dekha hai".
- Page vector ke saath rakha jaata hai, uske andar nahi, isliye use badalna muft hai.
- Usi shaam program dobara chalao to kuch nahi hota.

> **Note:** Doosra embedding model lene par saare vectors phir se banane hote hain. Kai teams model ka naam mark mein daal deti hain, tab ye apne aap ho jaata hai.

## Hal tak pahuncho

### Example 1: 5 parts, jinme 2 waise hi hain, 1 ka page naya hai aur 2 ka ek hi naya text hai, batch 10

Do waise hi parts ko kuch nahi chahiye. Ek `set_page`. Baaki do ko ek hi vector chahiye: ek text, ek call, do `put`.

**Kyun ye example?** Paanch parts se ek hi text ke paise lagte hain, aur dono bills ka farak yahi hai.

### Brute force

Texts ki do lists se har ID ke liye alag batao ki kya hona chahiye. Check ke liye numbers sahi aate hain, par ye index aur service se baat nahi karta.

### Optimal

Aaj ke parts par ek baar chalo. Mark barabar: zyada se zyada `set_page`. Warna part ko note karo aur uska text uske mark ke neeche dict mein daalo. Phir texts ko `batch` ke groups mein bhejo, vectors ko mark se rakho, aur note kiye saare parts likho. Ant mein har purani row dekho: wo delete hoti hai agar uski ID aaj nahi aayi aur uska manual khulne mein fail nahi hua.

## Code likho

Input padho, `update_index` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) for n parts tonight and m in the index hai aur extra space O(n + m) hai.

Aam galti: Jo aaj nahi aaya wo sab delete karna. 364 raaton ko ye sahi hai, aur jis raat drive nahi hai us raat aadha index khaali kar deta hai.

**Sirf badlaav ke paise do, aur sirf wahi delete karo jise tumne dhoondha hai.**

## Samasya

**Har chalu van ko ek line do, uski sabse nayi sighting ke saath ya khaali.**

## Samasya samjho

Sabse nayi ka matlab ek hi row hona chahiye, chahe 2 rows ka time sabse naya ho. Jo rule time par ruk jaata hai wo faisla kismat par chhod deta hai, aur phir screen har refresh par badalti hai.

> **Note:** Tie me kaun jeetega, ye poochho; khud akele tay mat karo. Yahan Bhaskar booth par bharosa karte hain, kyunki GPS kuch kilometre idhar udhar ho sakta hai.

## Hal tak pahuncho

V14 ko 07:15:00 par booth ne dekha (row 1) aur GPS ne bhi (row 2). V20 08:00:00 par dikhi (row 3), aur uske baad 06:20:00 ki ek late GPS row aayi (row 4). V31 kabhi nahi dikhi. **Kyun ye example?** Isme tie hai, late row hai aur bina row wali van hai.

V14 ko time se sort karo: dono rows barabar. Booth pehle aata hai, isliye row 1 jeeti. V20 ko time se sort karo: row 3 jeeti, jabki row 4 ka `row_id` bada hai. V31 me rank karne ko kuch hai hi nahi, isliye use sirf vans ki list se shuru hua `LEFT JOIN` bacha sakta hai.

## Code likho

Window har van ke andar rule ke teeno, yaani 3 hisson se rank karti hai. Condition `r.rn = 1` ki jagah `ON` me hai: `WHERE` me wo V31 ko hata deti, jiska `rn` NULL hai.

[[code-tabs]]

## Jaancho aur seekho

Saboot ek ginti hai: result me har baar utni hi rows hain jitni chalu vans. Wo van bhi check karo jiski sabse nayi jagah NULL hai; wo NULL hi rehti hai. **Time complexity:** `n` sightings sort karne ke liye `O(n log n)`.

## Samasya

**Period ko chunks mein aise copy karo ki ruka hua program wahin se aage chale, bina koi gap chhode.**

```text
Input
1
{"first": "2024-02-26", "last": "2024-03-04", "readings": {"2024-02-26": 510, "2024-02-27": 522, "2024-02-29": 540, "2024-03-01": 551, "2024-03-02": 560, "2024-03-04": 583}, "nights": [{"days": 4, "power": 3}, {"days": 4, "power": null}]}

Output
{"asked": [["2024-02-26", "2024-02-29"], ["2024-03-01", "2024-03-04"]], "missing": []}
```

Sample 1 ki pehli raat mein teen calls ki bijli hai, yaani theek ek chunk. Saved din 1 March hai, aur doosri raat wahin se shuru hoti hai.

## Samasya samjho

- Chunk tabhi poora hai jab teeno calls chal gayi hon.
- `asked` dikhata hai ki poore hue din dobara fetch hue ya nahi.
- `missing` wo din dikhata hai jinhe program copy hua maanta hai par wo hue nahi.

> **Note:** Ye isliye chalta hai ki reading do baar likhne se table wahi rehti hai.

## Hal tak pahuncho

### Example 1: chhe din, pehle 2 ke chunks, phir 3 ke

Raat 1 mein chaar calls ki bijli hai. Wo 1 aur 2 June copy karke 3 June save karti hai. Phir 3 aur 4 June fetch hote hain, aur write par bijli jaati hai. Raat 2 3 June padhti hai, 3 se 5 June fetch karti hai, write karti hai, 6 June save karti hai, aur aakhri din copy karti hai.

**Kyun ye example?** Aadha hua chunk bas dobara ho jaata hai, naye size mein.

### Brute force

Bachi hui bijli ginte hue saari raatein chala kar dekho. Iske liye aage ka pata hona chahiye, jo asli program ko nahi hota, par saaf dikhta hai ki kin chunks ko teeno calls milin.

### Optimal

Saved din padho, ya pehla din lo. Jab tak wo aakhri din ke baad nahi hai: chunk ka ant nikalo, fetch karo, write karo, aur ant ke agle din ko save karo. Do raaton ke beech sirf wahi ek text rehta hai.

## Code likho

Input padho, `fill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d) per case, d days hai aur extra space O(1) kept between nights hai.

Aam galti: Chunk ka number save karna. Hafton tak chalta hai, phir koi board ke server par bojh kam karne ko chunks chhote karta hai, aur din chhoot jaate hain ya dobara copy hote hain.

**Pehle write karo, jagah baad mein save karo, aur wo jagah ek din ho.**

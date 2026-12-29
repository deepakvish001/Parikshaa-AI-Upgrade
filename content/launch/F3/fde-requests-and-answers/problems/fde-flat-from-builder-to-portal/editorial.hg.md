## Samasya

**Builder ke ek record ko tay ki hui table se hamari listing banao, ya jo kuch rok raha hai sab ke naam batao.**

```text
Input
2
{"prj": "GRN", "unit_no": "T2-1104", "config": "3 BHK", "area": 1240, "area_unit": "SQFT", "price_lakh": "72.5", "stat": "AV", "possession": "03/2027"}
{"prj": "GRN", "unit_no": "T2-1105", "config": "shop", "area": 1240, "area_unit": "SQFT", "price_lakh": "80", "stat": "SD", "possession": "RTM"}

Output
{"listing": {"area_sqft": 1240, "bedrooms": 3, "price_paise": 725000000, "ready_from": "2027-03", "ref": "GRN/T2-1104", "status": "available"}}
{"problems": ["config"]}
```

Pehla flat saare niyamon par baithta hai. Doosra ek shop hai, jiski hamari listing mein jagah nahi, isliye field ke naam ke saath mana hota hai.

## Samasya samjho

- `area` aur `area_unit` do fields hain aur do problems ho sakte hain.
- `None` price ka matlab hai, "on request"; gaayab price ka koi matlab nahi.
- `SD` aur `RG` builder ke liye alag hain aur buyer ke liye ek.

> **Note:** Table wahan rakho jahan builder ki team padh sake. Naye codes aate rehte hain, aur kisi ko batana hota hai unka matlab.

## Hal tak pahuncho

### Example 1: metre mein likha ek flat

`area` 125 aur `SQM`: 125 guna 10764 hai 1345500, 500 jodo to 1346000, 1000 se kaato to 1346. Asli value 1345.5 hai, theek aadha, aur wo upar gayi. Price `"1.15"`: digits `115` guna 100000 hai 11500000 paise.

**Kyun ye example?** Area theek aadha hai, jahan seedha kaatne se ek kam aata hai, aur price kabhi float banta hi nahi.

### Brute force

Har field ke liye ek chhota checker likho aur numbers ke liye decimals lo. Lamba hai, par patterns ki doosri jaanch ke liye achha hai.

### Optimal

Aathon fields ek ke baad ek lo. Text wale fields ko poore pattern se dekho, taaki kuch faaltu na ghuse. Paise aur area ko poore numbers mein rakho. Naam ek list mein jama karo aur jawab ant mein banao: problems hon to problems, warna listing.

## Code likho

Input padho, `to_listing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `int(float("64.07") * 10000000)` 640699999 deta hai. Ek paisa chhota hai, par dono systems phir kabhi nahi milte, aur kisi ko pata nahi kyun.

**Mapping ek agreement hai: jo usmein nahi wo sawaal hai, andaaza nahi.**

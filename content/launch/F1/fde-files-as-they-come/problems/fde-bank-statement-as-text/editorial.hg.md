## Samasya

**Chhape hue statement ki lines ko jod kar har entry ka ek record banao.**

```text
Input
1
{"text": "Account 4471, Dairy Cooperative\nDate        Particulars              Amount\n02/11/2026  MILK SALE CITY DEPOT     18,400.00 CR\n            UTR 88123\n03/11/2026  FEED BILL                 7,250.50 DR\n"}

Output
[{"amount": "18,400.00 CR", "date": "02/11/2026", "text": "MILK SALE CITY DEPOT UTR 88123"}, {"amount": "7,250.50 DR", "date": "03/11/2026", "text": "FEED BILL"}]
```

Account ki line aur columns ki line kisi bhi entry se pehle aati hain. Lines 3 aur 5 mein date aur amount hain, isliye har ek se entry shuru hoti hai. Line 4 mein dono nahi, isliye wo line 3 ki entry ko aage badhati hai.

## Samasya samjho

- Entry shuru karne ke liye ek nishaani kaafi nahi: particulars mein bhi dates aur amounts hote hain.
- Page ki line entry ke andar bas ittefaq se hai. Wo usse kuch nahi leti.
- Ant wali line ke baad kuch nahi gina jaata, chahe wo entry jaisa dikhe.

> **Note:** Aisa text aksar PDF se nikalta hai. Pehle bank se data file maango; kai banks ke paas hoti hai aur wo batate nahi.

## Hal tak pahuncho

### Example 1: page se kati hui ek entry

Lines hain `04/11/2026 RENT 900.00 DR`, `Page 1 of 2`, `SHOP 2`. Pehli line text `RENT` ke saath entry kholti hai. Page ki line chhoot jaati hai aur entry khuli rehti hai. `SHOP 2` judta hai, aur text `RENT SHOP 2` hai.

**Kyun ye example?** Isse dikhta hai ki chhodi hui line se ye nahi badalna chahiye ki kya khula hai.

### Brute force

Pehle lines ki list saaf karo, jahan jahan entry shuru hoti hai wahan nishaan lagao, aur do jagahon ke beech ka sab jodo. Ye bhi utna hi sahi hai; bas har line memory mein rehti hai aur unhe chaar baar dekhna padta hai.

### Optimal

Har line ko shabdon mein badlo jinke beech ek space ho. `***` par ruko. Khaali, page aur columns ki lines chhodo. Date aur amount dono hon to nayi entry kholo. Warna line ko pichhli entry mein jodo, agar koi ho.

## Code likho

Input padho, `read_statement` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Har date par entry shuru karna. Tab `28/10/2026 AND LATER` bina paise ki entry ban jaati hai, aur upar wali entry apna ant kho deti hai.

**Record kis se shuru hota hai is par sakht raho, aur baaki sab pichhle record ka hone do.**

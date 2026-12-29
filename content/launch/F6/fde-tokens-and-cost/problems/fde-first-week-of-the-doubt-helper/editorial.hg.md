## Samasya

**Pehle saat dinon se batao ki mahina kitne ka padega aur budget kab paar hoga.**

```text
Input
1
{"start": "2027-01-04", "spent": [400, 380, 390, 410, 420, 600, 900], "holidays": [], "month": "2027-02", "budget": 15000}

Output
{"bill": 14000, "over_on": null}
```

February 2027 mein har weekday theek chaar baar hai, isliye 3500 ke chaar hafte 14000 dete hain.

## Samasya samjho

- Mahine alag hote hain: Saturday se shuru hone wale 31 dinon mein paanch Saturday, Sunday aur Monday hote hain.
- Launch wala mahina chhota hai, aur use poore mahine se milane par customer bina wajah darega ya befikar ho jaayega.
- `over_on` ke liye dates ke kram mein chalta total chahiye, sirf jod nahi.

> **Note:** Finance head ko number uske aadhaar ke saath do: "ek hafte se, holidays Sunday jaisi". Chaar hafte ho jaayein to phir se forecast karo.

## Hal tak pahuncho

### Example 1: ek holiday wala hafta

Normal din 10, 12 aur 14 ke hain, Thursday ki holiday 40 ki, Sunday 40 ka. Normal Thursday ko phir (10 + 12 + 14) / 3 = 12 milta hai. Aane wali holiday ko 40.

**Kyun ye example?** Holiday ka rule dono taraf chalta hai: use pattern se nikaalo, aur jahan holiday aaye wahan wapas rakho.

### Brute force

Saari dates likho, har ek ke liye saat din dhoondo, aur har chalta total pehle din se jodo. Jawab sahi hai, bas lamba hai, aur wahi din baar baar judte hain.

### Optimal

Pehle normal weekdays ki table banao aur khaali jagah average se bharo. Phir mahine par ek baar chalo. Har din par jo rule pehle lage wo lo, total badhao, aur budget ke upar ka pehla din yaad rakho.

## Code likho

Input padho, `forecast` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per case hai aur extra space O(1) hai.

Aam galti: Average din ko mahine ki lambai se guna karna. Saada February mein ye mil jaata hai, aur paanch Sunday ya ek holiday aate hi galat ho jaata hai.

**Us calendar ka forecast karo jo sach mein aayega, kisi average mahine ka nahi.**

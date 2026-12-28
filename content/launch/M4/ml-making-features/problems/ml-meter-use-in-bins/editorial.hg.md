## Samasya

**Pichhle saal ke gharon se barabar ginti wale groups ke borders seekho, phir har naye ghar ko uska group do.**

```text
Input                        Output
1                            10.000000 30.000000 50.000000 70.000000 90.000000
9 6 4                        1 0 3 0 3 3
50 10 90 30 70 20 60 40 80
30 29 95 5 70 90
```

Nau sorted values ki jagah 0 se 8 hai, aur chaar groups unhe 0, 2, 4, 6, 8 par kaatte hain. 29 wala ghar border 30 tak nahi pahuncha, isliye wo group 0 mein hai.

## Samasya samjho

- Borders sirf `old` se aate hain; `new` unhe kabhi nahi hilata.
- Barabar borders jud jaate hain, isliye jawab mein `q` se kam groups ho sakte hain.
- Beech ke border par wali value upar jaati hai.

> **Note:** Barabar chaudai wale groups yahan kaam nahi karte. 90,000 units wali ek factory baaki saare gharon ko pehle group mein daba deti.

## Hal tak pahuncho

### Example 1: ek gali ke chaar ghar

Purani values 6, 2, 8, 3, sorted 2, 3, 6, 8, aur do groups. Jagah 0, 1.5 aur 3 hain, isliye borders 2, 4.5 aur 8. Beech ka border sirf 4.5 hai. 4, 5 aur 20 wale naye ghar beech ke 0, 1 aur 1 borders tak pahunchte hain, aur yahi unke groups hain.

**Kyun ye example?** 20 wala ghar har border se upar hai, phir bhi use alag rule nahi chahiye.

### Brute force

Har nayi value ke liye beech ke borders par chalo aur gino ki kitno tak pahunchi. 50,000 ghar aur 20 groups par plain Python mein ye lagbhag das lakh steps hain.

### Optimal

Purani values sort karo, di hui jagahon par borders padho, unhe round karo aur har ek ko ek baar rakho. Value ka group un beech ke borders ki ginti hai jo usse bade nahi hain. Borders sorted hain, isliye binary search ye ginti turant deti hai, saari nayi values ke liye ek saath. Barabar hone par search ko daayein jaana hai.

## Code likho

Input padho, `use_in_bins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + m log q) hai aur extra space O(n + m) hai.

Aam galti: Saare borders mein search karna. Tab sabse bade ghar ko aisa group number milta hai jo hai hi nahi, aur ye sirf training ki sabse badi value par dikhta hai.

**Borders purani rows se aate hain, aur group beech ke paar kiye borders ki ginti hai.**

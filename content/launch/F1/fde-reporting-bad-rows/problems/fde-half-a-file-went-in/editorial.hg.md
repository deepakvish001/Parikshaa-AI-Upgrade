## Samasya

**File ki koi bhi row load hone se pehle poori file ka ek faisla do.**

```text
Input
2
{"rows": 40, "findings": [{"row": 5, "level": "error", "problem": "class: empty"}, {"row": 5, "level": "error", "problem": "age: empty"}, {"row": 9, "level": "warning", "problem": "phone: empty"}], "limits": {"few": 2, "reject": 30, "same": 50, "hold": 5}}
{"rows": 8, "findings": [{"row": 2, "level": "error", "problem": "class: empty"}, {"row": 3, "level": "error", "problem": "class: empty"}, {"row": 4, "level": "error", "problem": "age: empty"}], "limits": {"few": 2, "reject": 30, "same": 50, "hold": 5}}

Output
{"bad": 1, "load": 39, "reason": "ok", "verdict": "accept"}
{"bad": 3, "load": 0, "reason": "bad rows", "verdict": "reject"}
```

Row 5 mein do errors hain par wo 40 mein ek hi bad row hai, aur ek row `few` se zyada nahi, isliye file andar jaati hai. Chhoti file mein aath mein se teen rows bad hain, `few` aur 30 percent dono se zyada.

## Samasya samjho

- Bad rows aur ek problem ki rows, dono row numbers ke set se gine jaate hain.
- `few` chhote schools ko bachata hai, niyam 3 mein bhi.
- Niyamon ka kram bhi kaam ka hissa hai: reject pehle aata hai.

> **Note:** `hold` ka koi maalik hona chahiye. Customer ko batao ki ruki file kise milegi aur kab tak dekhi jaayegi, warna wo wahin padi rahegi.

## Hal tak pahuncho

### Example 1: sheet jo ek column daayin taraf paste hui

600 rows, aur har ek par warning `name: has digits`, kyunki naam ke column mein phone numbers hain. Bad rows 20 hain, yaani 3 percent. Sirf errors dekho to file theek hai. 100 percent rows par wahi warning use rokti hai.

**Kyun ye example?** Isi case ne zile ko nuksaan kiya tha, aur ise sirf niyam 3 dekhta hai.

### Brute force

Har niyam ke liye findings par alag chakkar lagao, exact fractions ke saath. Bharosa karna aasaan hai, par problems zyada hon to list kai baar padhi jaati hai.

### Optimal

Findings ek baar padho. Error wali rows ek set mein daalo, aur har row ko uski problem ke set mein. Sabse bade set wali problem lo. Phir paanchon niyam kram se poocho, aur ginti ke 100 guna ko percent guna rows se milao.

## Code likho

Input padho, `judge_file` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f) for f findings hai aur extra space O(f) hai.

Aam galti: Milane se pehle hisse ko poore percent mein round karna. 19 mein 1 matlab 5.26 percent, 5 se zyada, par round kiya hua 5 na kehta hai.

**Pehle poocho ki file sahi hai ya nahi, phir hi ye ki rows sahi hain ya nahi.**

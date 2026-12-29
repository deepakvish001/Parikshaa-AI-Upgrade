## Samasya

**Har gym ko har month ki ek line do, taaki "pichhla month" sach me pichhla month ho.**

## Samasya samjho

₹50,000 ke saamne ₹46,000 matlab -8%. Yeh 50,000 Kothrud ki February ki income hai. March me koi receipt nahi thi, isliye `GROUP BY` ke baad uski row hi nahi bani, aur `LAG` ne upar wali row le li: February.

Galti chupchaap hoti hai. Na koi error, na NULL, bas ek number jo normal lagta hai. Use sirf wahi pakad saka jo us paani me khada tha.

> **Note:** `GROUP BY` sirf un rows se groups banata hai jo maujood hain. Jis din, month ya gym me kuch nahi hua, use kahin aur se lana padta hai, aksar calendar se.

## Hal tak pahuncho

**Kyun ye example?** Sample 1 me Kothrud ka March khaali hai aur Baner ke poore 6 months hain. Purani query Baner ke liye sahi hai, isiliye slide itne din chalti rahi.

Steps:

1. 6 months banao.
2. Unhe gyms se join karo, har gym ke opening month se aage.
3. Paid receipts LEFT JOIN karo aur khaali sum ko 0 banao.
4. Ab `LAG` safe hai.
5. Percentage tabhi likho jab base 0 se upar ho. "0 se 46,000" ka koi percentage nahi hota.

## Code likho

`status` ki condition `ON` me rehni chahiye. `WHERE` me rakhoge to sirf cancelled receipts wala month join ke baad hat jaayega.

[[code-tabs]]

## Jaancho aur seekho

Test karo: aisa month jab poori chain ne kuch nahi becha, sirf cancelled receipts wala month, 0 se neeche ka base, aur July me khulne wala gym. **Time complexity:** `R` receipts ke liye `O(R log R)`; calendar me har gym ki sirf 6 rows hain.

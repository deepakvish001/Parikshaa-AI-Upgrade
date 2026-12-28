## Samasya

**Us program ko theek karo jise gaanon ko is kram mein lagana tha ki unki disha sunne wale se kitni milti hai.**

```text
Input   Output
1       1 2
3 2 2   1.000000 0.707107
1 0
3 4
10 0
1 1
```

Sunne wala (1, 0) hai. Gaana 1 usi line par hai aur use 1 milta hai, gaana 2 ko 0.707107 aur gaana 0 ko 0.6. Sabse achhe do 1 aur 2 hain.

## Samasya samjho

- Sirf disha ginti hai: das guna lamba gaana bhi wahi nazdeeki paata hai.
- Zero wali rows ki nazdeeki 0 hai, jo ulti disha wale gaane se behtar hai.
- 9 decimals tak round karne se barabar dishayein sach mein barabar ho jaati hain.

> **Note:** Error message aana to kismat ki baat hai. Square table par shapes fit ho jaati hain, koi line shikayat nahi karti, aur kram chupchaap galat hota hai.

## Hal tak pahuncho

### Example 1: do gaane, do numbers

Table (3, 4) aur (0, 1) hai, sunne wala (0, 1) hai. Rows ki lambai 5 aur 1 hai, isliye nazdeeki 0.8 aur 1 hai. Galat program columns naapta hai, 3 aur 4.12, aur 4 / 3 aur 1 / 4.12 paata hai. 1 se badi nazdeeki ho hi nahi sakti, aur yahi suraag hai.

**Kyun ye example?** 1 se badi value bina code padhe galti saabit kar deti hai.

### Brute force

Har gaana alag lo, uske squares aur products loop mein jodo, aur sort karo. Ye sahi hai aur is par bharosa aasaan hai, isliye chhoti tables par apna sudhaar isi se jaancho.

### Optimal

Har line ke saath shape likho. Dot products ki shape `(n,)` hai, isliye lambaiyon ki shape bhi `(n,)` honi chahiye: har row ki ek, squares `d` columns ke aar paar jodkar. Program ne unhe `n` rows ke neeche ki taraf joda aur `d` lambaiyan paayi. Axis badlo, baaki sab sahi hai: zero ka bachaav, rounding aur stable sort.

## Code likho

Input padho, `closest_songs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d + n log n) hai aur extra space O(n) hai.

Aam galti: Galti ki jagah sirf error ko hatana, jaise poori table ki ek hi lambai lena. Program tab chal jaata hai aur lambe gaane jeet jaate hain.

**Aisi table se test karo jo square nahi hai, aur dekho ki koi nazdeeki 1 se upar na jaaye.**

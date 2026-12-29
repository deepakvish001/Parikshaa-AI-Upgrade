## Samasya

**Dheeme scorer ki thodi calls se hits ko behtar kram mein lagao, bina wo khoye jo wo padh nahi paaya.**

```text
Input
2
{"hits": [{"id": "PON/7", "text": "farm pond half of it"}, {"id": "CYC/2", "text": "cycle for girls"}, {"id": "PON/9", "text": "pond cost form"}], "k": 5, "limit": 3, "size": 2, "calls": 4, "busy": [], "worth": {"pond": 5, "cost": 4}}
{"hits": [{"id": "PEN/1", "text": "old men"}, {"id": "PEN/2", "text": "widow pension"}, {"id": "PEN/3", "text": "pension for all"}], "k": 1, "limit": 3, "size": 2, "calls": 1, "busy": [], "worth": {"widow": 7}}

Output
{"calls": 2, "ids": ["PON/9", "PON/7"]}
{"calls": 1, "ids": ["PEN/2"]}
```

Case 1 mein chaar pieces do calls mein aa jaate hain. PON/9 ke dono words ek hi piece mein hain aur wo 9 se jeetta hai; CYC/2 padha gaya aur uska isse koi lena dena nahi.

## Samasya samjho

- Words ki limit chup hai: koi error nahi batata ki doosra page padha nahi gaya.
- `None` ek call kharch karta hai aur texts ke baare mein kuch nahi batata.
- Jis circular ka aakhri piece rate nahi hua wo judged nahi hai, chahe pehle pieces achhe dikhein.

> **Note:** Pehle hits ki ginti ghadi se chuno: ek call 300 ms leti hai aur caller 2 second rukta hai, to tumhare paas bas 6 calls hain.

## Hal tak pahuncho

### Example 1: limit 2, size 2, do calls, aur hits A `a b c`, B `c`, C `b`

Line hai `a b`, `c`, `c`, `b`. Call 1 A ke dono pieces rate karti hai, call 2 B aur C ko. `c` ke 3 aur `b` ke 1 point ho to A ko 3, B ko 3, C ko 1. Kram A, B, C hai. Call 2 busy ho to sirf A judged hai, aur B aur C bina judge hue peeche aate hain.

**Kyun ye example?** Ye dikhata hai ki busy call se jo pata hai wo badalta hai, jo hai wo nahi.

### Brute force

Nikalo ki kitni calls kaamyaab hoti hain. Wo ginti guna size, itne pieces aage se rate hue. Unhe case ke apne data se score karo. Asli client ye nahi kar sakta, par isse kram saabit hota hai.

### Optimal

Pieces ki seedhi line banao, har ek ke saath uske hit ka number. Tukde bhejo; asli jawab ke baad hi aage badho; call na bache to ruko. Phir jis hit ke saare scores hain use uska maximum milta hai, baaki rest mein jaate hain. Pehle 0 se upar wale judged, phir rest.

## Code likho

Input padho, `second_look` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(W + h log h) per case, with W words and h hits hai aur extra space O(W) hai.

Aam galti: Scores ki ek hi list jisme har anjaan cheez ke liye zero ho. Tab screen theek usi waqt sabse chhoti hoti hai jab system sabse busy ho.

**Padha nahi gaya, iska matlab ye nahi ki kaam ka nahi.**

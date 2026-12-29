## Samasya

**Limit mein jitni poori rows aa sakein do, aur batao ki baaki kaise milengi.**

```text
Input
1
{"rows": [{"id": "R101", "status": "dirty"}, {"id": "R102", "status": "dirty"}, {"id": "R103", "status": "dirty"}, {"id": "R104", "status": "dirty"}], "start": 0, "limit": 150}

Output
{"next": 3, "rows": [{"id": "R101", "status": "dirty"}, {"id": "R102", "status": "dirty"}, {"id": "R103", "status": "dirty"}], "total": 4}
```

Teen rows aur frame milakar 138 characters hain. Chauthi se 176 ho jaate, isliye `next` 3 hai aur `total` 4.

## Samasya samjho

- `total` se model imaandaar rehta hai: wo "4 mein se 3" keh sakta hai, "sirf 3" nahi.
- Aadhi row bilkul na hone se buri hai, kyunki kata hua hissa model khud bhar deta hai.
- `cut` wali row isliye hai ki agla sawaal aage badhe, dohraaya na jaaye.

> **Note:** Asli limits tokens mein hoti hain, characters mein nahi. Thodi jagah chhodo to characters ek safe aur fast andaaza hain.

## Hal tak pahuncho

### Example 1: khoyi hui cheezon ki list

Limit 120 hai aur do rows hain, pehli 30 characters ki aur doosri 90 ki. Frame 35 ka hai. Pehli row se 65 hote hain aur wo li jaati hai. Doosri ke saath, comma aur space ke do aur null wale `next` ke teen aur jodkar, 160 ho jaate. Isliye ek row jaati hai aur `next` 1 hai.

**Kyun ye example?** Ye un teen cheezon ko dikhata hai jo judti hain: frame, rows, aur unke beech ki jagah.

### Brute force

Rows ki har ginti ke liye, sabse badi se neeche tak, reply banao aur naapo. Ye sahi hai, par wahi rows baar baar likhi jaati hain.

### Optimal

Rows par ek baar chalo. Copy mein texts chhote karo, row naapo, comma aur space ke 2 jodo, aur frame us `next` ke saath jodo jo is ginti par hoga. Jo pehli row zyada ho jaaye wahin ruko. Hisse mein ek bhi na ho to sirf ID bhejo.

## Code likho

Input padho, `fit_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(limit + n) per case hai aur extra space O(limit) hai.

Aam galti: Sirf rows naapna. Tab reply 35 ya zyada characters lamba ho jaata hai, kabhi kabhi hi, aur hamesha sabse busy din par.

**Rows ke beech mein kaato, aur hamesha batao kya bacha hai.**

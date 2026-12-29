## Samasya

**Dono tarah ki galtiyan gino aur wo ek rule dhoondho jiske na hone se sabse zyada bachta hai.**

```text
Input
1
{"messages": [{"good": true, "stopped_by": ["digits"]}, {"good": true, "stopped_by": ["digits"]}, {"good": true, "stopped_by": []}, {"good": false, "stopped_by": ["orders"]}, {"good": false, "stopped_by": []}], "rules": ["digits", "orders"], "good_cost": 60, "bad_cost": 500}

Output
{"bad_missed": 1, "good_stopped": 2, "saving": 120, "switch_off": "digits"}
```

Do achhe messages ruke aur ek bura chhoot gaya. `digits` ke bina dono achhe nikal jaate hain, yaani 120 ki bachat.

## Samasya samjho

- `good_stopped` call centre mehsoos karta hai, `bad_missed` ke baare mein akhbaar likhta hai.
- Message tabhi chhootta hai jab uska **aakhri** rule hatta hai.
- 0 ki bachat safety rule ko chhedne ki wajah nahi hai.

> **Note:** Rule sach mein band karne se pehle wo bure messages padho jinhe usne akele roka. Ek hafte ke thode se numbers zyada nahi hote.

## Hal tak pahuncho

### Example 1: ek shaant hafte ke teen rules

Good cost 40, bad cost 300. Rule A ne akele 9 achhe aur 1 bura message roka: 360 minus 300, yaani 60. Rule B ne akele 2 achhe roke: 80. Rule C sabse zyada chala, 30 achhe messages par, par hamesha A ke saath: 0. Isliye pehle B jaata hai.

**Kyun ye example?** Sabse zyada shor karne wala rule yahan sabse bura chunaav hai, aur ye sirf akele roke hue messages ki ginti dikhati hai.

### Brute force

Har rule ko hata kar poora kharcha dobara nikalo. Is par bharosa karna aasaan hai, par har rule ke liye saare messages phir se padhe jaate hain.

### Optimal

Messages par ek baar chalo. Chale hue naamon ka set banao, dono galtiyan gino, aur theek ek naam bache to message uske khaate mein likho: achhe ke liye plus, bure ke liye minus. 0 se upar sabse badi bachat jeetti hai, barabar ho to pehla naam.

## Code likho

Input padho, `review_guard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + r) for m messages and r rules hai aur extra space O(r) hai.

Aam galti: Rules ko is se rank karna ki wo kitne achhe messages par chale. Rules ek doosre par chadhte hain, aur do mein se ek ko band karne se member ke liye kuch nahi badalta.

**Guard ko us kaam se parkho jo wo akela karta hai, dono taraf.**

## Samasya

**`k` threads `k` blocks of boxes kaise ginein, aur main thread unke results kaise jode?**

```text
Input            Output
5 2              150 2 90
10 20 30 40 50   2
```

Do clerks ke liye paanch boxes teen aur do boxes ke blocks dete hain. Unmein 60 aur 90 hain, to total 150, block 2 sabse ameer, aur do threads ne boxes padhe.

## Samasya samjho

- Har box exactly ek baar padha jaata hai, aur main thread se nahi.
- Tumhara method return hote hi teeno numbers print ho jaate hain.

> **Note:** yahan do threads kabhi ek hi jagah nahi likhte, to lock ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: saat boxes, teen clerks

Saat boxes aur teen threads mein sizes 3, 2, 2 hain. Paisa 1, 2, 3, 4, 5, 6, 7 ho to slots 6, 9 aur 13 bante hain. Teen joins ke baad main thread unhe jod kar 28 banata hai aur 13 wala block 3 chunta hai.

**Kyun ye example?** sizes dikhate hain ki barabar baantne ke baad bacha box kahan jaata hai.

### Brute force

Main thread ka ek loop saare boxes par utne hi time mein sahi numbers deta hai, par koi thread kaam nahi baantta, jabki task wahi hai.

### Optimal

Pehle blocks ki borders nikaalo. Har block ke liye ek thread start karo; wo local `long` mein jodta hai aur result ek baar apne array slot mein likhta hai. Kisi ko join karne se pehle sabko start karo, taaki wo sach mein saath chalein. Aakhri `join()` ke baad har slot main thread ko dikhta hai. Slots par chalo, total jodo aur pehla sabse bada yaad rakho.

## Code likho

Input padho, `countBoxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(k) hai.

Aam galti: join se pehle jodna, ya har block ko `n / k` boxes dekar baaki kho dena.

**Kaam karte waqt alag slots, padhne se pehle `join()`.**

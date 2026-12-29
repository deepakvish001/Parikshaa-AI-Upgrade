**Batao ki string `text`, `pattern` me poori tarah fit hoti hai ya nahi.** **Poora** text **poore** pattern me fit hona chahiye.

Pattern aise padha jaata hai:

- lowercase letter ka matlab theek wahi letter;
- `.` ka matlab koi bhi ek letter;
- `*` kisi letter ya `.` ke theek baad aata hai, aur matlab hai "wo sign, zero ya zyada baar".

To `a*` khaali string, `a`, `aa` waghera me fit hota hai. `.*` letters ki kisi bhi line me fit hota hai, aur usme letters alag alag ho sakte hain.

Function `fitsSlip(text, pattern)` likho (Python aur C me: `fits_slip`) jo true ya false lautaye.

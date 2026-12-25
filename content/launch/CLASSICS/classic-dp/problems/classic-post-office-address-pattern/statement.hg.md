Sitapur post office me har parcel par ek chhota area code `text` hota hai. Har sorting bag par ek parchi lagi hai jis par `pattern` likha hai. Parcel us bag me tabhi jaata hai jab **poora** code **poore** pattern me fit ho.

Pattern aise padha jaata hai:

- lowercase letter ka matlab theek wahi letter;
- `.` ka matlab koi bhi ek letter;
- `*` kisi letter ya `.` ke theek baad aata hai, aur matlab hai "wo sign, zero ya zyada baar".

To `a*` khaali string, `a`, `aa` waghera me fit hota hai. `.*` letters ki kisi bhi line me fit hota hai, aur usme letters alag alag ho sakte hain.

**Batao ki code `text` parchi `pattern` me poori tarah fit hota hai ya nahi.**

Function `fitsSlip(text, pattern)` likho (Python aur C me: `fits_slip`) jo true ya false lautaye.

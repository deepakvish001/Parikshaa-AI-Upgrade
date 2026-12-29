## Samasya

**Mehmaan ki ichchhaayein kisi bhi kram mein rakho aur thali bante waqt khaali jagah defaults se bharo.**

```text
Input           Output
5               paneer rotis 2 rice jeera spice 2 curd no extras papad price 126
new a paneer    aloo rotis 4 rice none spice 2 curd no extras - price 92
rice a jeera
extra a papad
serve a
serve b
```

Table `a` par chawal hai, isliye do rotiyan aisa default hain jo chawal ko dekhta hai. Table `b` 4 rotiyon wali saadi thali 92 mein deta hai.

## Samasya samjho

- Do fields ko asli values ke saath ek teesri haalat chahiye, "nahi bataya".
- Rotis ka default chawal ko dekhta hai, aur curd ka default spice ko. Dono pehle `build()` ke baad bhi badal sakte hain.
- `Thali` ko chhe pakki values milti hain, defaults ka koi niyam uske paas nahi.

> **Note:** Builder un values ko naam bhi deta hai jo constructor mein padhi nahi jaatin.

## Hal tak pahuncho

### Example 1: ek mehmaan jo mann badal leta hai

Order chole ka hai, spice 4. Pehla `build()` curd deta hai, kyunki kuch bola nahi gaya aur 4 kaafi hai. Phir mehmaan spice 1 leta hai. Doosra `build()` curd nahi deta. Agar usne curd ke liye yes bola hota, to wo rehta.

**Kyun ye example?** Doosri thali tabhi sahi banti hai jab default har build mein naya nikle.

### Brute force

Aam sets ke liye constructors likho. Paanch optional hisse 32 tarah se bole ya chhode ja sakte hain, aur chhe khaali values wali call mein pata nahi chalta ki spice kaunsa number hai.

### Optimal

Sirf wahi rakho jo bola gaya. `build()` mein rotis aur curd ke liye ek ek local variable lo, aur use tabhi bharo jab field abhi bhi "nahi bataya" ho. Defaults ke saare niyam ek hi method mein saath hain, aur fields mehmaan ki baat par sachche rehte hain.

```text
  ThaliBuilder(sabzi)                     Thali
  said: rotis?  rice   spice              six values, all known
        curd?   extras[]                  show()
      |                                     ^
      |   build()                           |
      +--> not said? take the default ------+

  the mark ? means: may be "not said"
```

## Code likho

Ek `ThaliBuilder` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e) for a thali hai aur extra space O(e) hai.

Aam galti: Kya nahi bataya gaya, ye jaanne ke liye `or` lagana, ya zero ya false dekhna. Phir jise roti nahi chahiye use 4 mil jaati hain.

**Jo bola gaya use us se alag rakho jo tumne maan liya.**

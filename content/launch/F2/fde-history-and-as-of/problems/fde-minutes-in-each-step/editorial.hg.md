## Samasya

**Jodo ki requests intezaar wale har step mein kitni der rahi.**

## Samasya samjho

Log ki row batati hai ki step kab shuru hua. Kab khatam hua, ye kahin nahi likha; wo usi request ki agli row mein hai, ya abhi kahin nahi.

> **Note:** Khuli requests chhod dene se report sach se achhi dikhti hai: jo sabse zyada der se atki hain unhi ki agli row nahi hoti. Shalini ko batao ki wo ab tak ke time ke saath andar hain.

## Hal tak pahuncho

Ek request lo jo 10 May ko 08:00 par aayi, 09:00 par dropped hui, aur 18 May ko survey ke liye phir uthayi gayi. **Kyun ye example?** Agar `'dropped'` wali row turant hata do, kyunki uska time nahi chahiye, to `'asked'` 18 May tak chalta rahega: aath din ka intezaar jo kisi ne kiya hi nahi. Wo row **end** ki tarah chahiye, aur uske baad hi ja sakti hai.

Plan ki hui visits ka ulta hai. Kal ki booked visit aaj ka stay khatam nahi kar sakti, isliye ye rows sabse pehle jaati hain. Order ye hai: plan ki hui rows bahar, agli row, khatam wale steps bahar, jod.

## Code likho

`LEAD(moved_at, 1, now_at)` har end deta hai. `strftime('%s', …)` ka fark poore seconds mein hota hai. `julianday` fraction deta hai, aur use kaatne par ek minute kho sakta hai.

[[code-tabs]]

## Jaancho aur seekho

Aisi request test karo jo kisi step mein wapas aaye (request ek hai, stays do), ek minute mein do rows, aur theek `now_at` wali row. Jod jaancho: saare minutes milkar har request ki zindagi ke barabar hain, khatam wala time chhod kar. **Time complexity:** `N` rows ke liye `O(N log N)`.

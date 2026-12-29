Aisi sheet load karo jiske columns ke naam purane, naye ya dono ho sakte hain, aur batao ki wo kahan sehmat nahi.

Ek jewellery company ne `Wt` ko `Net Wt` kiya, phir `Net Weight`. Uske chaalees karkhane alag dino par badalte hain, isliye purane naam ek tay aakhri din tak padhe jaate hain.

**`read_sheet(fields, day, rows)` likho.** `day` sheet ka din hai. `rows` dicts ki list hai, column se text ya `null` tak. `fields` ka har item ek dict hai:

- `field`: hamara naam; `names`: sheet mein uske naam, **sabse naya aakhir mein**;
- `old_until`: purane naamon ka aakhri din, `YYYY-MM-DD` (wo din bhi shaamil);
- `number`: `true`, jab values numbers hon.

Column na hona, `null` aur sirf spaces **khaali** hain. Baaki cells siron ke spaces ke bina padho. Har row aur field ke liye:

1. `old_until` tak saare naam padho, uske baad sirf sabse naya.
2. Padhe gaye saare naam khaali: value `null` hai. Din `old_until` ke baad ka ho aur koi purana naam bhara ho, to ye **late** bhi hai.
3. Bhare hue naam sehmat hain: value sabse naye bhare hue naam ka text hai. Text barabar hone chahiye, numbers number ki tarah barabar (`4.5` aur `4.50` sehmat hain).
4. Sehmat nahi: **conflict**. Poori row load nahi hoti.

**Ek dict return karo:**

- `rows`: har load hui row ke liye ek dict, jisme `row` (uska number, 1 se) aur har field ho;
- `conflicts` aur `late`: `[row, field]` ki lists, row se, phir `fields` ke kram mein;
- `old_names`: kisi bhi row mein, kisi bhi din bhare purane naam, alphabetical kram mein.

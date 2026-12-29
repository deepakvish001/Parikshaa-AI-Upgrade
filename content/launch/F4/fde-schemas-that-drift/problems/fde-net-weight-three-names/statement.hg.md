Do saal pehle jewellery company ki sheet mein column `Wt` tha. Phir wo `Net Wt` hua, aur is mahine `Net Weight` hai. Chaalees karkhane ek hi din nahi badalte: koi purana naam bhejta hai, koi naya, aur koi dono, taaki galti na ho. Company ne purane naamon ka aakhri din tay kar diya hai. Tab tak tumhare loader ko sab padhne hain.

**`read_sheet(fields, day, rows)` likho.** `fields` dicts ki list hai:

- `field`: hamara apna naam; `names`: sheet mein uske naam, **sabse naya aakhir mein**;
- `old_until`: aakhri din, `YYYY-MM-DD`, jab tak purane naam padhe jaate hain (wo din bhi shaamil);
- `number`: `true`, jab values numbers hon.

`day` sheet ka din hai. `rows` dicts ki list hai, column se text ya `null` tak. Column na hona, `null` aur sirf spaces, teeno **khaali** hain; baaki cells siron ke spaces ke bina padhe jaate hain. Har row aur field ke liye:

1. `old_until` tak saare naam padhe jaate hain. Uske baad sirf sabse naya naam.
2. Padhe gaye saare naam khaali hon to value `null` hai. Agar din `old_until` ke baad ka hai aur koi purana naam bhara hai, to wo row aur field **late** bhi hain.
3. Warna bhare hue naamon ko milao. Sab sehmat hon to value bhare hue naamon mein sabse naye wale ka text hai. Text tab sehmat hain jab barabar hon; numbers tab jab number ki tarah barabar hon, isliye `4.5` aur `4.50` sehmat hain.
4. Sehmat na hon to wo row aur field **conflict** hain. Kaun sahi hai koi nahi jaanta, isliye poori row load nahi hoti.

Ek dict return karo:

- `rows`: har load hui row ke liye ek dict, jisme `row` (uska number, 1 se) aur har field ho;
- `conflicts` aur `late`: `[row, field]` ki lists, row ke kram mein aur phir `fields` ke kram mein;
- `old_names`: wo purane naam jo sheet ki kisi bhi row mein bhare hain, kisi bhi din, alphabetical kram mein. Company inhi karkhanon ko phone karti hai.

## Samasya

**Register ki har row ka faisla karo: rakhna, hatana ya poochhna, aur wo rule batao jisne faisla kiya.**

## Samasya samjho

Rakhne wali row dhoondna aadha kaam hai. Baaki aadha wo hai jo Tsering padhengi: ek list jisme har hatayi gayi row apne jeetne wale ka naam aur wo rule batati hai jis par wo haari. Bina number wali rows ek doosre ki copy nahi hain. Unke baare me hum kuch nahi jaante, isliye poochhte hain.

> **Note:** Pehle din delete mat karo. Ye list bhejo, unhe tick karne do, aur hatayi gayi rows ko alag table me rakho.

## Hal tak pahuncho

Van KA05M9 ki 4 rows lo. Row 1: flag NULL, pass nahi, 2026-01-01 ko badli. Row 2: `N`, pass 2026-04-30 tak, 2025-06-01 ko badli. Row 3 row 2 ke barabar hai. Row 4 ka pass wahi hai aur wo 2025-01-15 ko badli. **Kyun ye example?** Hatne wali 3 rows me se har ek ko alag rule hatata hai.

Rule 1: NULL aur `N` dono ka matlab check nahi hua, isliye chaaron, yaani 4 rows barabar. Rule 2: row 1 ka pass nahi, wo haari. Rule 3: row 4 purani hai, wo haari. Rule 4: row 2 ka `row_id` row 3 se chhota hai. Row 2 rehti hai, aur rows 1, 3 aur 4 ke reasons hain `SHORTER PASS`, `SAME, LATER ROW` aur `OLDER ENTRY`.

## Code likho

`clean` har NULL ko aisi value banata hai jise compare kar sakein. `valid_to` me khaali text kisi bhi date se chhota hai. `CASE` rules ko ranking wale order me poochhta hai, aur hamesha rakhi gayi row `k` ke saamne: padosi se compare karo to koi row rule 4 par us row se haarti dikhegi jo khud rule 2 par haari thi.

[[code-tabs]]

## Jaancho aur seekho

Bhejne se pehle gino: `KEEP` lines utni hi honi chahiye jitni alag `van_key` values, aur saari lines mil kar utni jitni table me rows. **Time complexity:** `n` rows rank karne ke liye `O(n log n)`. Yahi list customers, dukaanon ya patients ke liye bhi chalti hai; sirf rules badalte hain.

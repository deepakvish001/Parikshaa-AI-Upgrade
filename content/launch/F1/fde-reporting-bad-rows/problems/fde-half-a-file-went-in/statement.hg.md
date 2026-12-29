Ek school ne apni sheet ek column daayin taraf khiska kar paste kar di. Importer ne 310 rows chhod di jo padhi nahi gayi, aur 290 load kar li jo ittefaq se theek dikhti thi. Ek hafte tak un 290 bachchon ka naam unke pita ka naam raha. Ab zila chahta hai ki program pehle **poori file** dekhe aur `accept`, `hold` ya `reject` kahe.

**`judge_file(rows, findings, limits)` likho.** `rows` file ki rows ki ginti hai. `findings` dicts ki list hai jinmein `row`, `level` (`error` ya `warning`) aur `problem` hain. Ek row mein kai findings ho sakti hain, wahi finding do baar bhi. `limits` mein chaar whole numbers hain: `few`, `reject`, `same` aur `hold`. Aakhri teen percent hain.

Row **bad** hai jab usmein kam se kam ek `error` ho. In niyamon ko upar se dekho; jo pehla sach ho wahi faisla karta hai:

1. File mein koi row nahi: `reject`, reason `no rows`.
2. Bad rows saari rows ke `reject` percent se zyada hain: `reject`, reason `bad rows`.
3. Ek hi `problem`, error **ya** warning ke roop mein, saari rows ke `same` percent se zyada par hai: `hold`, aur reason hai `same: ` aur uske peeche wo problem. Kai hon to sabse zyada rows wali batao, aur barabar ho to text ke kram mein pehli.
4. Bad rows saari rows ke `hold` percent se zyada hain: `hold`, reason `bad rows`.
5. Warna `accept`, reason `ok`.

Chhote gaon ka school 8 bachche bhej sakta hai, aur wahan ek bad row hi 12.5 percent hai. Isliye niyam 2 aur 4 sirf un files ko dekhte hain jinmein `few` se **zyada** bad rows hon, aur niyam 3 mein problem tabhi ginti hai jab wo `few` se **zyada** rows par ho.

Ek dict return karo jismein `verdict`, `reason`, `bad` (bad rows ki ginti) aur `load` hain: abhi kitni rows andar jaati hain. `accept` mein ye wo rows hain jo bad nahi, baaki dono mein 0.

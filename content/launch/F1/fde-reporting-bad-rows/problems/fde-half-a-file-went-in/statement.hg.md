**`judge_file(rows, findings, limits)` likho**: file ki saari findings dekho aur `accept`, `hold` ya `reject` kaho.

Ek school ne apni sheet ek column daayin taraf khiska kar paste kar di. Importer ne 310 rows chhodi aur 290 load kar li jo ittefaq se theek dikhti thi, bachche ke naam ki jagah pita ka naam. Zila chahta hai ki pehle **poori file** jaanchi jaaye.

- `rows`: file ki rows ki ginti.
- `findings`: dicts jinmein `row`, `level` (`error` ya `warning`) aur `problem` hain. Ek row mein kai ho sakti hain, wahi finding do baar bhi.
- `limits`: chaar whole numbers, `few`, `reject`, `same` aur `hold`. Aakhri teen percent hain.

Row **bad** hai jab usmein kam se kam ek `error` ho. Jo niyam pehle sach ho wahi faisla karta hai:

1. File mein koi row nahi: `reject`, reason `no rows`.
2. Bad rows saari rows ke `reject` percent se zyada hain: `reject`, reason `bad rows`.
3. Ek hi `problem`, error **ya** warning, saari rows ke `same` percent se zyada par hai: `hold`, aur reason hai `same: ` aur uske peeche wo problem. Kai hon to sabse zyada rows wali batao; ginti barabar ho to text ke kram mein pehli.
4. Bad rows saari rows ke `hold` percent se zyada hain: `hold`, reason `bad rows`.
5. Warna `accept`, reason `ok`.

Bahut chhoti file mein ek bad row hi bada percent hai. Isliye niyam 2 aur 4 ke liye `few` se **zyada** bad rows chahiye, aur niyam 3 mein problem tabhi ginti hai jab wo `few` se **zyada** rows par ho.

**Ek dict return karo** jismein `verdict`, `reason`, `bad` (bad rows ki ginti) aur `load` hain (abhi kitni rows andar jaati hain: `accept` mein wo rows jo bad nahi, warna 0).

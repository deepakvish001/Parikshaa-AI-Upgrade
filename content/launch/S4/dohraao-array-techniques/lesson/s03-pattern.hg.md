Statement kabhi nahi kehta "window lagao". Wo clues deta hai. Unhe padhna seekho.

| Statement me clue | Auzaar | Kyun fit hai |
|---|---|---|
| Ek fixed array par bahut saare sawaal "l se r tak total" | prefix sums | har jawab 1 ghataav hai |
| Bahut saare updates "l se r tak har jagah c jodo", phir final array | difference array, phir ek prefix pass | har update 2 writes hai |
| Wahi grid par: rectangle ke total ya rectangle updates | 2D prefix ya 2D difference | 4 kone |
| "Lagaatar", "sabse accha total", values negative ho sakti hain | Kadane | negative run agle run ki kabhi madad nahi karta |
| Lagaatar theek k ka har block | fixed window | khisko: 1 jodo, 1 hatao |
| Kisi niyam ke saath sabse lamba ya sabse chhota stretch, values negative nahi | variable window | window badhne par niyam sirf aur tootta hai |
| Sorted data, kisi sum wale pairs, ya 2 sorted lists | two pointers | har kadam 1 value hamesha ke liye hataata hai |
| "In place", "O(1) extra memory", kram bana rahe | write pointer, swaps, reversals | array khud apni kachchi jagah hai |
| Grid jo rings me chalaaya, ghumaaya, ya rows aur columns se khoja jaaye | matrix patterns | boundaries aur kone |

Jab 2 rows fit lagein, to 3 sawaal poochho:

1. **Kya values negative ho sakti hain?** To sum window toot jaati hai. Kadane lo, ya prefix sums.
2. **Kya data sorted hai, ya main use sort kar sakta hoon?** To two pointers chal sakte hain.
3. **Kya bahut saare queries ya bahut saare updates hain?** Ek baar pehle se nikaal lo: prefix ya difference array.

**Hal kiya udaharan 1: Pushkar ka mela.** Mela 10 din chalta hai. 5 bookings har ek l se r tak har din c visitors laati hain. Phir 4 sawaal poochhte hain "din x se din y tak kitne visitor-din?"

Yahan 2 clues hain. "l se r tak har din c jodo" matlab difference array. "x se y tak total", baar baar poochha gaya, matlab prefix sums. Brute force har sawaal ke liye har booking ko din-din chalta hai: har sawaal O(bookings × days). Auzaar ek ke baad ek jud jaate hain. `diff[l] += c` aur `diff[r + 1] -= c` har booking O(1) me lete hain. 1 prefix pass har din ke visitors deta hai, aur 2nd prefix pass har sawaal ka jawab `pre[y] - pre[x - 1]` se deta hai. Program har jawab ko brute force se jaanchta hai.

> **Note:** `diff` me `n + 2` slots hain. Din 10 par khatam hone wali booking `diff[11]` me likhti hai.

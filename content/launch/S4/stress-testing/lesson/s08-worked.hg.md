Udaharan 1 aur 2 un sections me hain jo wo sikhaate hain. Yahan wo 3rd ke saath hain, taaki tum 1 chun kar dobara chala sako.

| program | section | jo bug ye dhoondhta hai | jo sabse chhota failing test ye print karta hai |
|---|---|---|---|
| udaharan 1: ek stress run | compare loop | Kadane me `best = 0` | n = 1, a = -6: brute -6, tez 0 |
| udaharan 2: chhota karna | chhota failing test | 2 pointers har match par 1 pair ginte hain | `0 -1 0`, k = -1: brute 2, tez 1 |
| udaharan 3: valid generator | ye section | search kabhi n nahi lautaata | `0 0 1 1`, x = 11: brute 4, tez 3 |
| dry-run program | dry run | Kadane me `best = 0` | `-1 -3`: brute -1, tez 0 |

**Hal kiya udaharan 3: generator ko valid input banana chahiye.** Task: array sorted hai, to pehla index i print karo jisme `a[i] >= x`, ya n agar aisa koi nahi. Tez solution ek binary search hai jo `hi = n - 1` se shuru hota hai. Ye kabhi n nahi lauta sakta, to jab bhi x har value se bada ho, ye fail hota hai. Generator sorted array safe tareeke se banata hai: har value pichhli value plus 0 se 3 tak ka ek random kadam. Seed 99 ke saath loop test 1 par rukta hai: `0 0 1 1` aur x = 11, jahan brute 4 kehta hai aur tez solution 3. Fix `hi` ko n se shuru karta hai; tab 2000 tests match karte hain.

Output ki aakhri line doosra pehlu dikhati hai. Theek kiya search aise generator ke saath chalaya jaata hai jo sort karna bhool jaata hai: 0 se 9 tak ki values kisi bhi order me. Ye test 5 par "fail" hota hai, `6 4` aur x = 5 par. Search sahi hai; input "sorted" wala niyam todta hai, aur unsorted input par binary search ka koi matlab nahi. **Invalid input par mismatch generator ka bug hai, tumhare solution ka nahi.** Mismatch par bharosa karne se pehle jaancho ki input statement ka har niyam maanta hai.

**Pehle andaaza lagao.** Udaharan 1 me, agar values 0 se 9 tak hon to pehla failing test kya hoga? Koi nahi: koi negative value na ho to sabse bada stretch sum kabhi 0 se neeche nahi jaata, to `best = 0` nuksaan nahi karta, aur saare 1000 tests match karte hain. Chhoti ranges me khatarnaak values honi chahiye. Udaharan 3 me, agar x sirf 0 se 3 tak jaaye to kya `hi = n - 1` fail hoga? Haan, par kam baar. Unhi 2000 tests me x 1121 baar har value se upar hota hai jab x 12 tak jaata hai, aur sirf 232 baar jab wo 3 tak jaata hai. Bahut tang range bhi bug chhupa sakti hai.

**Inhe badlo.** Udaharan 1 me -9 ko 0 kar do aur bug ko chhupte dekho. Udaharan 2 me chhota karne wale hisse me values wapas -20..20 kar do aur dekho sabse chhota test kitna lamba ho jaata hai. Udaharan 3 me generator ka `sorted ?` wala hissa hata do aur theek kiye search ko "fail" hote dekho.

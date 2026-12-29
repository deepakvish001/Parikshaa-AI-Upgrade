## Samasya

**Har asli crossing ek baar gino, machine ne use chahe kitni baar bheja ho.**

## Samasya samjho

Poora sawaal ek hi baat par tika hai: 2 rows ek hi event kab hain? `row_id` har copy me naya hai, isliye wo nahi bata sakta. Ek jaisa dikhna bhi saboot nahi, kyunki 2 lanes ek jaisi dikhne wali rows bana sakti hain.

> **Note:** Machine jinki hai unse poochho. Counter ka restart kisi column me nahi likha; wo Joseph ko batana pada.

## Hal tak pahuncho

Plaza P1 ki 4 rows lo: event 5 at 23:59:58, event 6 at 23:59:58, event 5 phir se 23:59:58 par, aur event 5 agle din 04:45:00 par. **Kyun ye example?** Isme ek asli copy hai, 1 second me 2 lanes hain aur restart hua counter hai.

Sirf `evt_no` se dekho to aakhri row hat jaati, jabki wo nayi gaadi hai. Sirf time aur toll se dekho to event 5 aur 6 mil kar 1 ho jaate. Plaza, number aur crossing time teeno saath lo to 3 events aur 1 copy milte hain, aur sadak par yahi hua tha.

## Code likho

Pehla step 3 key columns par group karta hai. Har copy ka toll same hai, isliye `MAX(toll_ps)` wahi toll hai. Doosra step events ko din se group karta hai; har ek ki `n_rows - 1` rows faltu thi. Din `crossed_at` se aata hai, `recv_at` se nahi.

[[code-tabs]]

## Jaancho aur seekho

Check karo ki `crossings + copies` table ki rows ke barabar hai: ye ek jod Joseph ko kisi bhi query se jaldi mana lega. **Time complexity:** `n` rows group karne ke liye `O(n log n)`. Baad me in 3 columns ko unique key bana do, taaki copies andar aa hi na sakein.

Doosre roop me dono pointers left se shuru hote hain aur right chalte hain. Hum unhe **slow** aur **fast** kehte hain, ya **write** aur **read**.

- `fast` har element par ek-ek karke jaata hai.
- `slow` batata hai ki agla rakha jaane wala element kahan jaayega.

1 niyam yaad rakho, **invariant**: `slow` ne aage jo hissa banaya hai wo pehle se final hai. `slow` kabhi `fast` se aage nahi jaata, to hum koi bina padhi value overwrite nahi karte. Kaam **in place** hota hai, O(1) extra memory me.

**Sorted list se duplicates hatao.** Ek school ke gate scanner ne kuch roll numbers do baar padh liye: `3 3 7 9 9 9 12 15 15 21`. Copies bagal-bagal hain, kyunki list sorted hai. `roll[0]` rakho. Har `fast` par, agar `roll[fast]` aakhri rakhe number `roll[slow]` se alag hai, to `slow` ko 1 badhao aur use wahan copy karo. Pehli `slow + 1` jagahein ant me `3 7 9 12 15 21` ban jaati hain.

**Ek value hatao, kram rakho.** Ek cloud kitchen din ke orders rupees me likhta hai, aur 0 cancel hua order hai: `250 0 0 180 420 0 90 310 0`. `read` har order par jaata hai. Agar wo 0 nahi, to use `write` par copy karo aur `write` ko 1 badhao. 5 orders bachte hain, `250 180 420 90 310`, purane kram me.

**Hal kiya udaharan 2** dono chalata hai. Har ek ek hi pass hai: O(n) time.

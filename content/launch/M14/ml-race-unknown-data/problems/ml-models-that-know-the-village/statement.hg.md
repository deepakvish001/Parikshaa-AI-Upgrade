Ek gaon ka bank jaanna chahta hai ki ek ghar har mahine kitne sau rupaye wapas de sakta hai. `k` teams ne iske liye ek-ek model banaya hai. Saare models ne unhi `n` purane gharon ke baare mein bataya hai jinki sachchi rakam ab pata hai, aur `m` naye gharon ke baare mein bhi.

**Models ko milakar har naye ghar ke liye ek number do.**

Bank apne data ke baare mein itna bata sakta hai:

- Har ghar kisi gaon ka hai. Purani rows gaon `1` se `g` tak ki hain. **Naye ghar aise gaonon mein hain jinhe na kisi model ne dekha hai, na kisi purani row ne.**
- Har team ne poore-poore gaon lekar training ki. Table `trained` batati hai kaunse: `trained[j][v]` 1 hai jab model `j` ne gaon `v + 1` ke doosre gharon se training li, aur 0 jab usne wo gaon kabhi nahi dekha. Jahan `g` 16 ya zyada hai, har model ne zyadatar gaon dekhe the; kabhi kabhi kisi model ne saare dekhe hote hain. Har case mein kam se kam teen models ne chhah ya zyada gaon nahi dekhe the.
- Pichhle saal bank ne wo model liya jiska error purani rows par sabse kam tha. Naye gaonon mein wo sabse kharab models mein se nikla, aur aksar doosre models bhi wahan usi taraf galat the.
- Kuch models sabke liye lagbhag ek hi maatra se zyada, ya kam, bolte hain.

File ka score uske saare cases ke saare naye gharon, kul $N$, par ek saath nikla root mean squared error hai, jahan $\hat{y}_i$ tumhara number hai aur $y_i$ sachcha:

$$\text{score} = \sqrt{\frac{1}{N}\sum_{i=1}^{N}(\hat{y}_i - y_i)^2}$$

File tab accept hoti hai jab $\text{score} \le 2.8$. Tulna ke liye: sachchi rakam apne mean ke aas paas lagbhag 10 tak phaili hai.

**`blend_for_new_villages(trained, village, truth, said, said_new)` likho.** `trained` 0 aur 1 ka `(k, g)` array hai, `village` mein `n` purani rows ke gaon number 1 se `g` tak hain, `truth` mein unki sachchi rakam, `said` `(n, k)` hai aur `said_new` `(m, k)`: column `j` model `j` ka hai. `said_new` ke kram mein `m` numbers return karo. Cases ka aapas mein koi rishta nahi. Koi bhi tareeka chalega.

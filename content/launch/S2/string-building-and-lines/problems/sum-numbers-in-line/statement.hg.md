Hostel warden Sinha sir apna hisaab ek saadi text diary me rakhte hain. Har line me words aur rupees ki amounts mili hoti hain, jaise `paid 250 for milk and 40 for room b12`. Mahine ke aakhir me unhe **har line ki amounts ka total** chahiye.

Koi word number tabhi ginta hai **jab uska har character digit ho**. `b12`, `2nd` ya `x9y` jaise words codes aur naam hain, amounts nahi, isliye wo kuch nahi jodte, bhale unke andar digits hon.

Tumhe `t` lines milti hain. **Har line ke liye usme ke numbers ka jod print karo.** Jis line me koi number nahi, uska jod `0` hai.

Function `lineTotal(line)` likho. Ise ek poori line milti hai aur ye jod lautata hai. Iske aas-paas ka program lines padhta hai aur tumhara function jo lautata hai wo print karta hai.

Har line me 1 se `10000` words hain, **single spaces** se alag, shuru ya aakhir me koi space nahi. Word me sirf small letters aur digits hain. Number me koi leading zero nahi aur wo zyada se zyada `10^12` hai, isliye ek line ka jod `10^16` tak ho sakta hai: use 64-bit `long long` / `long` me rakho.

IIT Kharagpur ki hostel mess me ek token machine hai. Wo din ke tokens ek **dynamic array** me rakhti hai jo **capacity `c` ke saath khaali** shuru hota hai. Har token ek **push** hai:

- agar array bhara nahi hai, to push token likhta hai: **asli cost 1**;
- agar array **bhara** hai (size = capacity), to push pehle har token ko **`f` guna** bade naye array me copy karta hai, phir token likhta hai: **asli cost 1 + size**.

Mess secretary Sneha har push ke liye **`P` coins ki fixed fees** lena chahti hai aur use ek gullak me daalna chahti hai. `P` ka poora number hona zaroori nahi: gullak paise bhi leti hai, to coin ka koi bhi hissa chalega. Har push ke baad us push ki asli cost **gullak se** chukaayi jaati hai. Gullak 0 coins se shuru hoti hai aur kisi bhi push ke baad **kabhi 0 se neeche nahi** jaani chahiye.

Jaise, `c = 1`, `f = 2` ke saath: pushes 1, 2, 3, 4, 5 ki asli costs `1, 2, 3, 1, 5` hain (pushes 2, 3 aur 5 array badhaate hain, 1, 2 aur 4 tokens copy karke). `P = 2` ke saath 3 pushes ke baad gullak me `6 - 6 = 0` hain, par 5 pushes ke baad `10 - 12 = -2`. `P = 3` ke saath wo kabhi 0 se neeche nahi jaati.

`t` din hain. **Har din ke liye sabse chhoti fees `P` print karo jo `n` me se har push ke baad gullak ko 0 ya zyada rakhe, sabse chhote roop me fraction `p/q` ki tarah** (koi common factor nahi, `q ≥ 1`). Upar ke example ke liye sabse chhoti fees `12/5` hai: 5 pushes ke baad gullak me theek 0 hai. Har push kam se kam 1 ka hai, to jawab kam se kam `1/1` hai.

Ek function `fairFee(n, c, f)` likho (Python aur C me: `fair_fee`) jo do numbers `p` aur `q` lautaye.

Numbers bahut bade hain: `n` aur `c` `10^18` ho sakte hain, to pushes ek-ek karke nahi kar sakte. Floating point mat lo: fraction exact hona chahiye. C++ aur Java me `capacity · f` 64-bit integer ko overflow kar sakta hai, to guna se pehle jaancho.

Ek farm andaza lagata hai ki kitne beej ugenge. Uski table mein paani litre mein bhi hai aur baalti mein bhi, aur ek column "total" do aur columns ka jod hai. Aise columns wahi dohraate hain jo doosre pehle se kehte hain. Tab bahut saare alag weights bilkul ek jaisi predictions dete hain, aur sab barabar achhe hote hain.

$X$ table hai jisme $n$ rows aur $d$ columns hain, $y$ mein uge hue beejon ki ginti hai, aur $w$ weights hain, har column ka ek. $Xw$ predictions hain. Numbers ki list $v$ ki lambai $\|v\|$ uske squares ke sum ka square root hai. Yahan koi shuruaati weight nahi hai. **Best** weight vector wo hai jo galtiyon ke squares ke sum $\|y - Xw\|^2$ ko jitna ho sake utna chhota karta hai.

**`smallest_weights(X, y)` likho.** `X` ka shape `(n, d)` hai aur `y` ka shape `(n,)`. Teen cheezein return karo:

- `X` ka **rank**: uske kitne columns sach mein zaroori hain, taaki baaki sab unse ban sakein. Ise `X` ki singular values se nikalo: wo gino jo sabse badi ke $10^{-9}$ guna se upar hain. Zeros ki table ka rank 0 hai;
- saare best weight vectors mein se wo jiski **lambai** $\|w\|$ **sabse chhoti** hai. Aisa hamesha ek hi hota hai;
- `d` lambai ka array jisme 1 wahan hai jahan column ka weight **har best vector mein ek hi** hai, aur 0 jahan wo badal sakta hai. Zeros ke column ko 0 milta hai, kyunki us par koi bhi weight chalega.

`n`, `d` se chhota bhi ho sakta hai. Inputs ko mat badalna.

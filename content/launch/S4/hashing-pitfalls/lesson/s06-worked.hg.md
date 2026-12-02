Udaharan 1 aur 2 un sections me hain jo wo sikhaate hain. Yahan wo 3rd ke saath ek saath hain, taaki tum 1 chuno aur use dobara chalao.

| program | section | kya dikhaata hai | kya print karta hai |
|---|---|---|---|
| udaharan 1: naapa hua anti-hash test | worst case | 172933 ke 85500 multiples 1 bucket me | B, sabse bhari bucket, 85500000 compares |
| udaharan 2: composite keys | composite keys | 6 tickets par 6 key recipes | har recipe ki alag keys aur pehla clash |
| udaharan 3: Integer cache | ye section | 127 aur 128 ke liye `==` aur `equals` | har comparison ke liye true ya false |
| dry-run program | dry run | 7 buckets me 5 keys, plain aur mixed | har bucket aur har compare |

**Hal kiya udaharan 3: Integer cache.** Java program 127 ko 2 baar aur 128 ko 2 baar box karta hai aur har pair ko `==` aur `equals` se compare karta hai. Phir wo key 5 ko 2 maps, `morning` aur `evening`, me har ek me 128 baar ginta hai, aur `get(5) == get(5)` compare karta hai jab dono counts 127 hon aur phir jab 128 hon. Output 127 ke liye true padhta hai, `==` ke saath 128 ke liye false, aur `equals` aur `int` comparison ke liye har baar true.

C++ me boxing nahi hai, to C++ program uska ek model banata hai. `Box` ek `int` rakhne wale object ka pointer hai. `valueOf` −128 se 127 ke liye 256 shared boxes me se 1 deta hai, aur baaki har value ke liye naya box, jo Java ka `Integer.valueOf` karta hai. `sameObject` pointers compare karta hai, Java ke `==` ki tarah; `sameValue` andar ke numbers compare karta hai, `equals` ki tarah. Dono programs same 6 lines print karte hain. C++ model padhna ye dekhne ka achha tareeka hai ki Java ka `Integer` variable number nahi, reference rakhta hai.

**Pehle andaaza lagao.** Udaharan 1 me agar tum sirf 85000 keys daalo to sabse bhari bucket kya hai? B ab bhi 85229 hai, aur 172933 % 85229 = 2475, to keys alag-alag buckets me fail jaati hain: sabse bhari me 1 key, 85000 nahi. Udaharan 3 me −128 ke liye `==` kya kehta hai? true, kyunki −128 cache me hai.

**Inhe badlo.** Udaharan 1 me `P` ko 172935 kar do: keys ab bucket 0 share nahi karti (sabse bhari bucket me 1 key), aur plain map phir tez hai. Isiliye anti-hash test 1 library ke liye banta hai. Udaharan 2 me `1000003` ko `10` kar do: 64-bit recipe bhi ab takraati hai, kyunki seats 40000 tak jaati hain. Udaharan 3 me dono counts 0 ki jagah 200 se shuru karo: ab `get == get` har line par false hai, kyunki koi count cache ke andar nahi.

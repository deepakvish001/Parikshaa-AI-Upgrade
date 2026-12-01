Pune ke Ganesh festival me Sameer ek stall chalata hai jiska naam hai **Lucky Pair**. Table par `n` cards ki ek line seedhi padi hai, aur har card par `0` se `1000000` tak ka ek number hai. Har shaam wo ek lucky total `T` bolta hai. Koi bhi do cards jinke numbers milkar theek `T` banate hain, ek lucky joda hain, aur har jode ke liye wo ek laddoo deta hai.

Stall khulne se pehle use jaanna hai ki kitne laddoo taiyaar rakhe: **cards ke kitne jode milkar theek `T` banate hain?**

Function `countPairs(a, target)` likho. Ise card numbers ka array `a` aur total `target` milta hai, aur ye positions `i < j` ke un jodon ki ginti lautata hai jinme `a[i] + a[j] = target`. Input padhne aur jawab print karne wala code pehle se likha hai.

Ek hi number wale do cards phir bhi do alag cards hain, to wo joda bana sakte hain. Par koi card khud se joda nahi bana sakta. Jawab `0` ho sakta hai, aur `2^31 − 1` se bada bhi, to use 64-bit integer me rakho.

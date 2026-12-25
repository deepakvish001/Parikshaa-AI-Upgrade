`n` smart meters ek row me lage hain, aur meter `i` fault code `c[i]` dikhata hai. Control room kisi code ko meters ke stretch me **widespread** kehta hai agar us stretch ke **ek-tihai se strictly zyada** meters wo code dikhate hain.

Tumhe `q` events kram se milte hain:
- `1 i x`: meter `i` ab code `x` dikhata hai.
- `2 l r`: **meters `l` se `r` me jitne codes widespread hain wo sab print karo**, sabse chhota pehle. Agar ek bhi nahi, to `-1` print karo.

Jaise 6 meters me code ko kam se kam 3 meters par dikhna hoga. Do theek ek-tihai hai, to wo kaafi nahi.

Function `commonCodes(code, events)` likho (Python aur C me: `common_codes`) jo har type 2 event ke liye widespread codes ki list lautaye. Koi na ho to list khaali hoti hai.

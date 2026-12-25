School library apna catalogue memory mein aisi values ke roop mein rakhti hai jo ek doosre ko point karti hain: plain objects, arrays, `Map`, `Set` aur class `Card` ke objects. Librarian ko changes try karne ke liye ek spare copy chahiye. Asli catalogue kabhi nahi badalna chahiye.

**`deepClone(value)` likho** aur poori copy return karo.

- Numbers waise hi rehte hain. `value` se pahunchne wale har object, array, `Map` aur `Set` ki theek ek nayi copy banti hai.
- Jo shared tha wo shared rahe: agar do jagah ek hi array tha, to copy mein bhi dono jagah ek hi naya array ho. Loops (value jo ghoom kar khud par aa jaaye) bhi chalne chahiye.
- `Map` ki keys aur `Set` ke members objects ho sakte hain. Unhe bhi copy karo.
- `Card` ki copy `Card` hi honi chahiye, plain object nahi.
- Keys aur members ka order wahi rakho.

Function ke aas paas ka program likha hua hai. Wo catalogue banata hai, `deepClone` ek baar call karta hai, aur phir `q` changes **sirf copy mein** karta hai. Change `i x` copy ke container number `i` par hota hai: array mein `x` push hota hai, set mein `x` add hota hai, object ya card mein key `new` par `x` set hota hai, map mein key `x` par `x` set hota hai. Ant mein wo original aur copy print karta hai, aur ye ki copy ke kitne containers asal mein purane the.

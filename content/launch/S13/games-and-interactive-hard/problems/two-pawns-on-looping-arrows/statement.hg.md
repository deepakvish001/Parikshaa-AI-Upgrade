**Directed graph par do pawns ki har shuruaat ke liye pata karo kaun jeetta hai, aur wins, losses, draws gino.** `n` spots aur `m` arrows hain. Ek red aur ek blue pawn spots par hain. Dono ek spot par ho sakte hain aur ek doosre ko rokte nahi.

Do khiladi baari baari khelte hain. Ek chaal me do me se **ek** pawn uske spot se nikalne wale arrow par chalta hai. Jo koi pawn nahi chala sakta wo haarta hai. Arrows loop bana sakte hain, to game hamesha chal sakta hai; wo draw hai. Har khiladi jeetna chahta hai, nahi to draw.

Shuruaat ke `n · n` tareeke hain: ek spot red ka, ek blue ka. **Gino ki kitni shuruaaton me pehla khiladi jeetta hai, kitni me doosra, aur kitni draw hain**, jab dono best khelein.

`countStarts(n, m, a, b)` likho (Python aur C me: `count_starts`), jahan arrow `i` `a[i]` se `b[i]` tak jaata hai. Ye teeno ginti isi kram me lautata hai.

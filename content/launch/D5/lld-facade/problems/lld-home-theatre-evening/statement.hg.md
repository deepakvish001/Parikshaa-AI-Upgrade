**`HomeTheatre` class likho**, jo ek call se film ki shaam shuru kare aur doosri call se use ulte kram mein khatam kare.

Ye classes tumhare hisse ke upar di hui hain:

- `Lights`: `level()` 0 se 100 tak ki roshni batata hai, `dim(level)` use set karta hai.
- `Machine`: `isOn()`, `on()`, `off()`. Projector aur sound dono `Machine` hain.
- `Player`: `play(film)`, `stop()`.

Tumhe `HomeTheatre(lights, projector, sound, player)` likhna hai, do methods ke saath:

- `start(film)` chaar kaam karta hai: `dim(10)`, projector on, sound on, `play(film)`. Jo machine pehle se on hai use koi call nahi jaati. True return karta hai. Agar shaam pehle se chal rahi hai to kuch nahi karta aur false return karta hai.
- `stop()` ulta karta hai: player ka `stop()`, sound off, projector off, lights wapas.
  - Machine sirf tab band hoti hai jab isi shaam ke `start` ne use on kiya ho **aur** wo abhi bhi on ho.
  - Lights us level par wapas jaati hain jo isi shaam ke `start` se theek pehle tha.
  - True return karta hai. Agar koi shaam nahi chal rahi to kuch nahi karta aur false return karta hai.

Shaam us `start` se, jisne true return kiya, agle `stop` tak chalti hai, log haath se kuch bhi karein. Log lights aur machines ko kabhi bhi badal sakte hain, tumhari class ke bina. `dim` har start aur har stop par ek baar call hota hai, level wahi ho tab bhi.

Diye hue objects har us call ko likhte hain jo kuch badalti hai. Ek saath kai hall ho sakte hain. Python mein `isOn` ka naam `is_on` hai.

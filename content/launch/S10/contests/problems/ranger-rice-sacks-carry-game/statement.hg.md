Ek jungle me `n` ranger camps ek tree ki tarah jude hain. Camp `1` head office hai, aur baaki har camp `i` ka ek parent camp `p_i` hai, head office ke raaste par agla camp. Camp `i` me chawal ke `a_i` sacks hain.

Ranger Asha aur Bhola **camp `v` par** ek game khelte hain. Sirf `v` aur uske peeche ke camps shaamil hote hain, yaani wo camps jinka head office ka raasta `v` se hokar jaata hai. Camp `v` us game ka store hai.

Wo baari baari chaal chalte hain, pehle Asha. Ek chaal me player `v` ke alawa koi shaamil camp `u` chunta hai jisme kam se kam ek sack ho, uske **koi bhi positive ginti** me sacks leta hai, aur unhe theek `k` camps `v` ki taraf le jaata hai. Agar `v` `k` camps se paas hai, to sacks `v` par chhod diye jaate hain. `v` par pade sacks phir kabhi nahi hilte. Jo player chaal nahi chal sakta wo **haarta** hai.

Tumhe `q` events milte hain:

- `1 u x`: camp `u` me ab `x` sacks hain.
- `2 v`: abhi ke sacks ke saath camp `v` par game hota hai. Game sirf kaagaz par hota hai, to koi sack sach me nahi hilta.

**Har game ke liye batao ki dono ke sabse achha khelne par kaun jeetta hai.**

Function `sackGame(n, parent, sacks, k, events)` likho (Python aur C me: `sack_game`) jo har game ke liye order me Asha ka `A` ya Bhola ka `B` wali ek string lautaye.

`think(parent, who, result, plays, c)` theek karo: do players ke game ka Monte Carlo tree search, jisme capture ke baad player **dobara** chal sakta hai. Ye toota hua hai: aisi chaal suggest karta hai jo saamne wala achha jawab de to haarti hai, aur zyada plays par aur pakka ho jaata hai; jab place `0` par Divya (player `1`) ki baari ho, to use haarne wali chaalein pasand aati hain. Har player ko **apne** liye achha chunne wala maanna hai.

Place `0` abhi ka pal hai; place `i` pehle wali place `parent[i]` ke neeche hai. `who[i]` wahan chalne wala player hai (`0` Arjun, `1` Divya). `result[i]` `i` se ek quick playout ka ant hai: `1` Arjun jeeta, `0` draw, `-1` Divya jeeti. Jis place ke neeche kuch nahi wo khatam game hai, aur `result[i]` uska asli ant.

Ek play:

1. `0` se **walk** karo. Jab tak abhi ki place ke saare children visit ho chuke hon, us child par jao jiska ye sabse bada ho:

$$U(j) = \text{mean}(j) + c \cdot \sqrt{\frac{\ln N(i)}{N(j)}}$$

 $i$ abhi ki place, $N$ place se guzre pehle ke plays, $\text{mean}(j)$ $j$ se guzre un plays ka average result. `1e-9` ke andar wali values barabar; chhota number jeetta hai.
2. **Open:** kuch children unvisited hon to sabse chhote number wale par jao aur ruko. Children na hon to ruko.
3. Jahan ruke wahan ka `result` padho.
4. Walk ki har place, `0` samet, ek play aur ginti hai aur result jodti hai.

**Return karo** `0` ke children ki visits number order mein, suggest kiya child (sabse zyada visits; tie: chhota number), aur saare plays ka average result `0` par chalne wale player ki nazar se (uski jeet `1`).

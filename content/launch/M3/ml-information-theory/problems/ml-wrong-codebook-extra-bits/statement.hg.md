Pahaad ka ek radio station kuch tay messages bhejta hai, jaise "sab theek" ya "jeep bhejo". Aam messages ke code chhote hain aur kam aane walon ke lambe. Shares $q$ ke liye bani codebook message $i$ par $\log_2 \frac{1}{q_i}$ bits kharch karti hai (bit ke tukde bhi chalenge).

Abhi jo book chal rahi hai wo **pichhle saal** ke counts se bani thi. Is saal messages doosre shares $p$ mein aate hain. Ab har message par average bits hain

$$\text{old} = \sum_{i:\ p_i > 0} p_i \cdot \log_2 \frac{1}{q_i}$$

Isi saal ke shares ke liye bani nayi book ko itne lagte

$$\text{best} = \sum_{i:\ p_i > 0} p_i \cdot \log_2 \frac{1}{p_i}$$

**`old_book_cost(new_counts, old_counts)` likho.** Dono poore numbers ke 1-D arrays hain, lambai barabar; har ek ko uske apne sum se bhaag do to $p$ aur $q$ milte hain. `old` aur `old - best` return karo, yaani har message par barbaad hue bits.

Agar koi message is saal bheja gaya par pichhle saal **kabhi nahi**, to purani book mein uska code hi nahi: dono numbers ke liye `np.inf` return karo. Jo message is saal nahi bheja gaya uska kharch kuch nahi, pichhle saal ka count jo bhi ho. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.

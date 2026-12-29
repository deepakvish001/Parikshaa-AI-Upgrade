Har gali ko ek number do, yaani wahan ka ghar aam taur par kitna kharch karta hai; kam orders wali galiyon ko saare orders ke average ki taraf kheencho.

$T$ **saare purane orders** ka average hai. Gali $c$ ke liye $n_c$ uske purane orders ki ginti hai aur $S_c$ unke rupees ka jod. Kheench $m \ge 0$ ke saath gali ka number hai

$$e_c = \frac{S_c + m \cdot T}{n_c + m}$$

Jis gali ka koi purana order nahi use $T$ milta hai.

**`lane_averages(lane, spent, new_lane, m)` likho.** `lane` aur `spent` `n` lambai ke 1-D integer arrays hain, `new_lane` `q` lambai ka 1-D integer array, aur `m` poora number. Har naye order ki gali ka number, input ke kram mein, `q` lambai ke **float array mein return karo**. Gali numbers ek arab tak ho sakte hain, isliye wo naam hain, positions nahi. Inputs mat badalna.

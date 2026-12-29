Predict the stars a member would give a film they have not seen. Members write 1 to 5 stars, half stars allowed.

Some members are generous, some strict, some films please nearly everybody, and **nobody picks films by chance**: in some data sets strict members go mostly to good films and generous ones sit through bad ones.

**Write `guess_stars(member, film, stars, n_members, n_films, ask_member, ask_film)`.** The first three are 1-D arrays of the filled cards; the last two the pairs to guess. **Return one number per pair.** A member or film asked about may have **no card at all**.

With your guesses $\hat r_i$ and the real stars $r_i$:

$$\text{RMSE} = \sqrt{\frac{1}{q} \sum_{i=1}^{q} (\hat r_i - r_i)^2}$$

A test passes when the RMSE is **at most `bar`**, given in the input. On all but the tiniest tests, neither the overall average nor the film's own average reaches the bar. Any quick enough method is fine; no random numbers are needed.

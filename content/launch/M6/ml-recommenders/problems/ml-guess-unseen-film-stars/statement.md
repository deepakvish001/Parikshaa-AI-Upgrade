A town's film society hands out a card after every show, and members write 1 to 5 stars on it, half stars allowed. The society wants to guess what a member **would** give to a film they have not seen.

Some members are generous and some are strict. Some films please nearly everybody. Not every member sees every film, and **nobody picks films by chance**: in some data sets the strict members go mostly to the good films, and the generous ones sit through the bad ones.

**Write `guess_stars(member, film, stars, n_members, n_films, ask_member, ask_film)`.** The first three are 1-D arrays of the same length, the cards already filled. The last two are 1-D arrays of the pairs to guess. Return one number for each pair. A member or a film in a question may have **no card at all**.

There is no single right answer here. The society kept the real stars of the asked pairs aside. Your guesses $\hat r_i$ are compared with these real stars $r_i$:

$$\text{RMSE} = \sqrt{\frac{1}{q} \sum_{i=1}^{q} (\hat r_i - r_i)^2}$$

A test is passed when the RMSE is **at most `bar`**, a number given in the input. On all but the tiniest tests, giving everyone the average of all stars does not reach the bar, and giving the film's own average does not either. You may use any method that is quick enough; no random numbers are needed.

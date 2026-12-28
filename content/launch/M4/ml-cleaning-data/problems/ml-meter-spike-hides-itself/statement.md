Farida looks after the electricity meters of a housing society in Bhopal. A loose wire sometimes sends one mad reading. She wants to try **two alarms** on the same readings and see which one notices.

**Alarm A** measures from the mean $\mu$ in units of the standard deviation $\sigma$ (divide by $n$, so `ddof` is 0):

$$A_i = \frac{|x_i - \mu|}{\sigma}, \qquad \sigma = \sqrt{\frac{1}{n} \sum_{j} (x_j - \mu)^2}$$

**Alarm B** measures from the median $m$ in units of $d$, the median of the distances from $m$:

$$B_i = \frac{0.6745 \cdot |x_i - m|}{d}, \qquad d = \text{median}(|x_1 - m|, \dots, |x_n - m|)$$

For an even count the median is the average of the two middle values. An alarm rings for a reading when its score is **greater than** `limit`.

Two special cases:

- if $\sigma$ is 0, alarm A rings for nobody;
- if $d$ is 0, alarm B rings for every reading that is **different from** $m$, and for no other.

**Write `two_alarms(readings, limit)`.** `readings` is a 1-D array of whole numbers. Return two arrays of `True` and `False`, both as long as `readings`: first alarm A, then alarm B. Do not change `readings`.

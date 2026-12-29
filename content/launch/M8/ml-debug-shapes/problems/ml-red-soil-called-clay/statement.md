**Find the bug** in the function that prepares photos for a model.

`photos` is an integer array of shape `(b, h, w, 3)`: `b` photos, `h` rows, `w` columns, and for every pixel its **blue, green, red** values from 0 to 255, in this order, as the camera gives them. `mean` and `std` hold three numbers each, for **red, green, blue**, in this order.

The model wants a float array of shape `(b, 3, h, w)`: for each photo the whole red plane first, then green, then blue. A pixel value $v$ of colour $c$ becomes

$$z = \frac{v / 255 - m_c}{s_c}$$

where $m_c$ is the mean and $s_c$ the spread (`std`) of that same colour.

**What is seen.** The output has the right shape. For a photo of red soil the green plane matches to the last digit, but the red and blue planes do not. With old settings, where all three colours had the same mean and spread, everything matched.

**Find what is wrong and repair `prepare_photos(photos, mean, std)`.** Do not change the inputs. The rest of the program is right.

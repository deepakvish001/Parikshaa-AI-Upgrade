In a hospital every patient waits for one of two things: the doctor calls the patient's name, or the bell of the patient's ward rings to say the doctor is leaving. There is no clock: the bell is the only time limit.

**Write `async def wait_turn(called, bell)`.** Both are `asyncio.Event` objects. Wait until **at least one** of them is set. Return `True` (seen) if the patient was called, else `False` (sent home). If both are set at the same moment, the patient is seen. After your function returns, it must leave nothing waiting on either event.

The program starts one waiting patient each, then plays `m` moments. In one moment several names can be called and bells rung together. After each moment it prints who left. It then counts forgotten waiters and the patients still waiting, rings every bell and lets them go.
